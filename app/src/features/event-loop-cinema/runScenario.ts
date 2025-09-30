// src/features/event-loop-cinema/runScenario.ts
export type Op = "micro:queueMicrotask" | "micro:promise" | "macro:timeout";
export type RecordItem = { label: string; kind: "micro" | "macro"; t: number };

const now = () => (typeof performance !== "undefined" ? performance.now() : Date.now());

export async function runScenario(ops: Op[], labels?: string[]): Promise<RecordItem[]> {
  const records: RecordItem[] = [];
  const push = (label: string, kind: "micro" | "macro") =>
    records.push({ label, kind, t: now() });

  ops.forEach((op, i) => {
    const label = labels?.[i] ?? op.replace("micro:", "µ:").replace("macro:", "M:");
    if (op === "micro:queueMicrotask") queueMicrotask(() => push(label, "micro"));
    if (op === "micro:promise") Promise.resolve().then(() => push(label, "micro"));
    if (op === "macro:timeout") setTimeout(() => push(label, "macro"), 0);
  });

  await 0; // flush micros
  await new Promise((r) => setTimeout(r, 0));
  await new Promise((r) => setTimeout(r, 0));

  if (records.length) {
    const t0 = records[0].t;
    records.forEach((r) => (r.t = +(r.t - t0).toFixed(2)));
  }
  return records;
}
