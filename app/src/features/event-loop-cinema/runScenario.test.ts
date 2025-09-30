import { describe, it, expect } from "vitest";
import { runScenario } from "./runScenario";

describe("runScenario", () => {
  it("orders microtasks before macrotasks", async () => {
    const out = await runScenario([
      "micro:promise",
      "macro:timeout",
      "micro:queueMicrotask",
      "macro:timeout",
    ]);
    expect(out.map((r) => r.kind).join(" → ")).toBe("micro → micro → macro → macro");
  });
});
