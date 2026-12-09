import { loadPyodide } from "./pyodide.mjs";

let pyodidePromise = null;

function getPyodide() {
  if (!pyodidePromise) {
    pyodidePromise = loadPyodide({
      indexURL: new URL("./", self.location).href,
    });
  }
  return pyodidePromise;
}

const WRAPPER = String.raw`
import io
import json
import sys
import traceback
import builtins

__out = io.StringIO()
__err = io.StringIO()
__saved = (sys.stdout, sys.stderr)
sys.stdout = __out
sys.stderr = __err

__dsh_inputs = list(__dsh_stdin)

def __dsh_input(prompt=""):
    if not __dsh_inputs:
        if prompt:
            print(prompt, end="")
        raise RuntimeError("这道题需要输入：请在编辑器下方「运行输入」里，每行填一个值，再点运行。")
    __value = __dsh_inputs.pop(0)
    if prompt:
        print(f"{prompt}{__value}")
    else:
        print(__value)
    return __value

builtins.input = __dsh_input

__result = {"ok": True, "stdout": "", "stderr": "", "tests": []}
try:
    exec(compile(__dsh_code, "<你的代码>", "exec"), __dsh_globals)
except SyntaxError as e:
    __result = {
        "ok": False,
        "error": "".join(traceback.format_exception_only(type(e), e)).strip(),
        "line": e.lineno,
        "stdout": __out.getvalue(),
        "stderr": __err.getvalue(),
        "tests": [],
    }
except BaseException as e:
    __tb = traceback.format_exc()
    __line = None
    for __frame in traceback.extract_tb(e.__traceback__):
        if __frame.filename == "<你的代码>":
            __line = __frame.lineno
    __result = {
        "ok": False,
        "error": __tb.strip(),
        "line": __line,
        "stdout": __out.getvalue(),
        "stderr": __err.getvalue(),
        "tests": [],
    }
finally:
    sys.stdout, sys.stderr = __saved

if __result["ok"]:
    __user_out = __out.getvalue()
    for __t in __dsh_tests:
        __name = __t.get("name", "测试")
        __kind = __t.get("kind", "python")
        if __kind == "stdout":
            __expect = __t.get("expect", "")
            __pass = __user_out.strip() == __expect.strip()
            __result["tests"].append({
                "name": __name,
                "pass": __pass,
                "error": "" if __pass else "输出与预期不一致：期望 " + repr(__expect)[:160] + "，实际 " + repr(__user_out)[:160],
            })
        else:
            try:
                exec(compile(__t.get("code", ""), "<测试>", "exec"), __dsh_globals)
                __result["tests"].append({"name": __name, "pass": True})
            except BaseException as __e:
                __result["tests"].append({
                    "name": __name,
                    "pass": False,
                    "error": f"{type(__e).__name__}: {__e}",
                })

__result["stdout"] = __result.get("stdout") or __out.getvalue()
__result["stderr"] = __result.get("stderr") or __err.getvalue()
json.dumps(__result, ensure_ascii=False)
`;

self.onmessage = async (event) => {
  const { id, code, tests, stdin } = event.data || {};
  if (!id) return;

  try {
    self.postMessage({ type: "status", id, stage: "loading" });
    const py = await getPyodide();

    const globals = py.toPy({ __name__: "__main__" });
    globals.set("__dsh_code", code ?? "");
    globals.set("__dsh_globals", globals);
    globals.set("__dsh_tests", py.toPy(tests || []));
    globals.set("__dsh_stdin", py.toPy(stdin || []));

    const raw = await py.runPythonAsync(WRAPPER, { globals });
    const result = JSON.parse(raw);

    globals.destroy();
    self.postMessage({ type: "done", id, result });
  } catch (error) {
    const message = error && error.message ? String(error.message) : String(error);
    const lineMatch = message.match(/line (\d+)/);
    self.postMessage({
      type: "error",
      id,
      error: message,
      line: lineMatch ? Number(lineMatch[1]) : undefined,
    });
  }
};

getPyodide()
  .then(() => self.postMessage({ type: "ready" }))
  .catch((error) => {
    self.postMessage({ type: "error", id: -1, error: `Python 引擎加载失败：${error}` });
  });
