// notebook-runner.js — run a Jupyter notebook's cells in the browser with Pyodide.
// No framework, no build step. One ES module. The page owns all markup and styling.
//
//   import { loadNotebook, createRunner } from './notebook-runner.js';
//   const cells = loadNotebook(notebookJson);          // [{index, type, source}]
//   const runner = await createRunner({ wheelUrls: ['./mlxtend-0.23.4-py3-none-any.whl'], onStatus: console.log });
//   const out = await runner.runCell(cells[i].source);  // {stdout, stderr, text, html, images, error, ms}

const PYODIDE_VERSION = 'v0.28.0';
const DEFAULT_INDEX_URL = `https://cdn.jsdelivr.net/pyodide/${PYODIDE_VERSION}/full/`;
const DEFAULT_PACKAGES = ['numpy', 'pandas', 'matplotlib', 'scikit-learn', 'scipy'];

/** Parse an .ipynb object into an ordered cell list. Markdown cells are returned too, so the page can render them. */
export function loadNotebook(nb) {
  const lines = (v) => (Array.isArray(v) ? v.join('') : String(v ?? ''));
  return (nb.cells || []).map((c, index) => ({
    index,
    type: c.cell_type,
    source: lines(c.source),
    outputs: (c.outputs || []).map((o) => ({
      type: o.output_type,
      text: lines(o.text || []),
      html: o.data?.['text/html'] ? lines(o.data['text/html']) : '',
      png: o.data?.['image/png'] || '',
    })),
  }));
}

const SETUP_PY = String.raw`
import ast, base64, contextlib, io, json, sys, traceback
import matplotlib
matplotlib.use('agg')
import matplotlib.pyplot as plt

_FIGS = []
NS = {'__name__': '__main__'}

def _capture_figures():
    for num in plt.get_fignums():
        fig = plt.figure(num)
        buf = io.BytesIO()
        fig.savefig(buf, format='png', bbox_inches='tight', dpi=110)
        _FIGS.append('data:image/png;base64,' + base64.b64encode(buf.getvalue()).decode('ascii'))
        plt.close(fig)

def _show(*args, **kwargs):
    _capture_figures()

plt.show = _show

def run_cell(code):
    """Execute one cell in the shared namespace and return everything the page needs, as JSON."""
    _FIGS.clear()
    # A notebook cell may carry IPython shell/pip magics, which do not exist here.
    # They are dropped line for line; the packages they would install are pre-loaded by the page.
    kept = []
    for line in code.splitlines():
        s = line.lstrip()
        kept.append('' if (s.startswith('!') or s.startswith('%')) else line)
    src = '\n'.join(kept)

    out, err = io.StringIO(), io.StringIO()
    text = html = ''
    try:
        tree = ast.parse(src, mode='exec')
    except SyntaxError:
        tb = traceback.format_exc()
        return json.dumps({'stdout': '', 'stderr': tb, 'text': '', 'html': '', 'images': [], 'error': tb, 'ename': 'SyntaxError'})

    last = None
    if tree.body and isinstance(tree.body[-1], ast.Expr):
        last = ast.Expression(tree.body.pop().value)

    ename = ''
    try:
        with contextlib.redirect_stdout(out), contextlib.redirect_stderr(err):
            exec(compile(tree, '<cell>', 'exec'), NS)
            if last is not None:
                val = eval(compile(last, '<cell>', 'eval'), NS)
                if val is not None:
                    try:
                        html = val._repr_html_()
                    except Exception:
                        html = ''
                    try:
                        text = repr(val)
                    except Exception:
                        text = ''
    except BaseException as exc:            # includes SystemExit from a stray exit()
        ename = type(exc).__name__
        err.write(traceback.format_exc())
    try:
        _capture_figures()                  # charts drawn without an explicit plt.show()
    except Exception:
        pass
    return json.dumps({
        'stdout': out.getvalue(), 'stderr': err.getvalue(), 'text': text, 'html': html,
        'images': _FIGS[:], 'error': err.getvalue(), 'ename': ename,
    })
`;

/**
 * Load Pyodide, preload the scientific stack, install the extra wheels, and return a runner.
 * onStatus(text) is optional: it receives short progress strings for a loading indicator.
 */
export async function createRunner({ indexURL = DEFAULT_INDEX_URL, packages = DEFAULT_PACKAGES, wheelUrls = [], dataFiles = [], onStatus = () => {} } = {}) {
  const t0 = performance.now();
  onStatus('loading the Python runtime');
  if (!window.loadPyodide) {
    await new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = indexURL + 'pyodide.js';
      s.onload = resolve;
      s.onerror = () => reject(new Error('could not load pyodide.js from ' + indexURL));
      document.head.appendChild(s);
    });
  }
  const pyodide = await window.loadPyodide({ indexURL });

  onStatus('loading numpy, pandas, matplotlib, scikit-learn');
  await pyodide.loadPackage(['micropip', ...packages]);
  if (wheelUrls.length) {
    onStatus('installing extra packages');
    const micropip = pyodide.pyimport('micropip');
    for (const url of wheelUrls) await micropip.install(url);
    micropip.destroy?.();
  }

  // Put the data files where the notebook expects them (the Python filesystem starts empty).
  if (dataFiles.length) {
    onStatus('loading data files');
    for (const url of dataFiles) {
      const name = url.split('/').pop();
      const buf = new Uint8Array(await (await fetch(url)).arrayBuffer());
      pyodide.FS.writeFile('/home/pyodide/' + name, buf);
    }
  }

  pyodide.runPython(SETUP_PY);
  const runCellPy = pyodide.globals.get('run_cell');
  const loadMs = Math.round(performance.now() - t0);
  onStatus('ready');

  return {
    pyodide,
    loadMs,
    /** Run one cell's source in the shared namespace. */
    async runCell(source) {
      const t = performance.now();
      const raw = runCellPy(source);
      const res = JSON.parse(raw);
      return { ...res, ms: Math.round(performance.now() - t) };
    },
    /** Run cells in order. stopOnError=false keeps going the way a student expects. */
    async runAll(sources, { stopOnError = false, onCell = () => {} } = {}) {
      const results = [];
      for (let i = 0; i < sources.length; i++) {
        const r = await this.runCell(sources[i]);
        results.push(r);
        await onCell(i, r);
        if (r.ename && stopOnError) break;
      }
      return results;
    },
    /** Wipe the namespace and start over without reloading Pyodide. */
    resetNamespace() {
      pyodide.runPython('NS.clear(); NS["__name__"] = "__main__"; _FIGS.clear(); plt.close("all")');
    },
  };
}
