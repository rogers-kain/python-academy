import fs from "node:fs";
import path from "node:path";
import { loadPyodide } from "pyodide";

const lessons = JSON.parse(fs.readFileSync(path.resolve("qa/lessons.json"), "utf8"));
const py = await loadPyodide({ indexURL: path.resolve("node_modules/pyodide") });

const failures = [];
let checked = 0;

for (const lesson of lessons) {
  for (const ex of lesson.exercises) {
    checked++;
    const g = py.toPy({ __name__: "__main__" });
    py.globals.set("__code", ex.solution);
    py.globals.set("__g", g);
    let run;
    try {
      run = JSON.parse(
        py.runPython(`
import io, sys, json
_buf = io.StringIO()
_saved = sys.stdout
sys.stdout = _buf
_err = None
try:
    exec(compile(__code, "<solution>", "exec"), __g)
except BaseException as e:
    _err = f"{type(e).__name__}: {e}"
finally:
    sys.stdout = _saved
json.dumps({"out": _buf.getvalue(), "error": _err})
`)
      );
    } catch (e) {
      failures.push(`${lesson.id}/${ex.id}: harness crash ${e}`);
      g.destroy();
      continue;
    }

    if (run.error) {
      failures.push(`${lesson.id}/${ex.id}: solution error ${run.error}`);
    }

    for (const test of ex.tests) {
      if (test.kind === "stdout") {
        if (run.out.trim() !== (test.expect ?? "").trim()) {
          failures.push(
            `${lesson.id}/${ex.id}/${test.name}: stdout mismatch\n  expected=${JSON.stringify(test.expect)}\n  actual  =${JSON.stringify(run.out)}`
          );
        }
      } else {
        py.globals.set("__code", test.code ?? "");
        py.globals.set("__g", g);
        const res = JSON.parse(
          py.runPython(`
import json
_err = None
try:
    exec(compile(__code, "<test>", "exec"), __g)
except BaseException as e:
    _err = f"{type(e).__name__}: {e}"
json.dumps({"error": _err})
`)
        );
        if (res.error) failures.push(`${lesson.id}/${ex.id}/${test.name}: ${res.error}`);
      }
    }
    g.destroy();
  }
}

console.log(JSON.stringify({ checked, failures: failures.length }, null, 2));
if (failures.length) {
  console.log(failures.join("\n\n"));
  process.exitCode = 1;
}
