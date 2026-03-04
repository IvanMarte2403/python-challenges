/* eslint-disable no-restricted-globals */
let pyodide = null;

self.onmessage = async function (event) {
  const { type, code, tests } = event.data;

  if (type === "init") {
    try {
      self.postMessage({ type: "init-progress", message: "Downloading Python runtime (~20MB)..." });
      importScripts("https://cdn.jsdelivr.net/pyodide/v0.27.5/full/pyodide.js");
      self.postMessage({ type: "init-progress", message: "Initializing Python..." });
      pyodide = await loadPyodide();
      self.postMessage({ type: "init-complete" });
    } catch (err) {
      self.postMessage({ type: "init-error", error: err.message });
    }
    return;
  }

  if (type === "run" || type === "run-only") {
    const stdout = [];
    const stderr = [];

    pyodide.setStdout({ batched: (msg) => stdout.push(msg) });
    pyodide.setStderr({ batched: (msg) => stderr.push(msg) });

    const startTime = performance.now();
    let testResults = [];
    let error = null;

    try {
      // Run user code
      await pyodide.runPythonAsync(code);

      // Run tests if provided
      if (type === "run" && tests && tests.length > 0) {
        const testAssertions = tests
          .map(
            (t, i) => `
try:
    ${t.assertion}
    __test_results__.append({"label": ${JSON.stringify(t.label)}, "passed": True, "error": None})
except AssertionError as e:
    __test_results__.append({"label": ${JSON.stringify(t.label)}, "passed": False, "error": str(e) if str(e) else "Assertion failed"})
except Exception as e:
    __test_results__.append({"label": ${JSON.stringify(t.label)}, "passed": False, "error": type(e).__name__ + ": " + str(e)})
`
          )
          .join("\n");

        await pyodide.runPythonAsync(`
__test_results__ = []
${testAssertions}
`);

        const pyResults = pyodide.globals.get("__test_results__");
        const jsResults = pyResults.toJs();
        testResults = jsResults.map((r) => ({
          label: typeof r.get === "function" ? r.get("label") : r.label,
          passed: typeof r.get === "function" ? r.get("passed") : r.passed,
          error: (typeof r.get === "function" ? r.get("error") : r.error) || undefined,
        }));
        pyResults.destroy();
      }
    } catch (err) {
      error = err.message;
    }

    const executionTimeMs = Math.round(performance.now() - startTime);

    self.postMessage({
      type: "execution-result",
      result: {
        stdout,
        stderr,
        testResults,
        success: !error && testResults.every((t) => t.passed),
        error: error || undefined,
        executionTimeMs,
      },
    });
  }
};
