// src/features/event-loop-cinema/EventLoopCinema.tsx
import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { runScenario, type Op, type RecordItem } from "./runScenario";
import { runConsoleDemo } from "./examples/consoleDemo";


const PRESETS: { name: string; ops: Op[]; labels?: string[] }[] = [
  {
    name: "Classic: micro before macro",
    ops: ["micro:promise", "micro:queueMicrotask", "macro:timeout", "macro:timeout"],
    labels: ["then()", "queueMicrotask", "timeout#1", "timeout#2"],
  },
  { name: "All macros", ops: ["macro:timeout", "macro:timeout", "macro:timeout"] },
  { name: "All micros", ops: ["micro:promise", "micro:queueMicrotask", "micro:promise"] },
];

export default function EventLoopCinema() {
  const [presetIndex, setPresetIndex] = useState(0);
  const [records, setRecords] = useState<RecordItem[] | null>(null);
  const preset = useMemo(() => PRESETS[presetIndex], [presetIndex]);

  const run = async () => {
    setRecords(null); // reset to trigger re-animations
    const out = await runScenario(preset.ops, preset.labels);
    setRecords(out);
  };

  return (
    <div className="p-6 max-w-3xl mx-auto space-y-4">
      <h1 className="text-4xl font-extrabold tracking-tight">Event Loop Cinema</h1>

      <div className="flex gap-2 items-center">
        <label className="text-sm">Preset:</label>
        <select
          className="border rounded px-2 py-1"
          value={presetIndex}
          onChange={(e) => setPresetIndex(Number(e.target.value))}
        >
          {PRESETS.map((p, i) => (
            <option key={p.name} value={i}>
              {p.name}
            </option>
          ))}
        </select>

        <motion.button
          onClick={run}
          whileTap={{ scale: 0.98 }}
          whileHover={{ y: -1 }}
          className="px-3 py-1 rounded bg-black text-white shadow"
        >
          Run
        </motion.button>

        <button
          onClick={runConsoleDemo}
          className="px-3 py-1 rounded bg-gray-700 text-white"
        >
          Console Demo
        </button>

      </div>

      {/* Animated ordered list */}
      <AnimatePresence mode="wait">
        {records && (
          <motion.ol
            key="list"
            initial="hidden"
            animate="show"
            exit="hidden"
            variants={{
              hidden: { opacity: 0, y: 4 },
              show: { opacity: 1, y: 0, transition: { staggerChildren: 0.08 } },
            }}
            className="list-decimal pl-6 space-y-1"
          >
            {records.map((r, i) => (
              <motion.li
                key={`${r.label}-${i}`}
                variants={{
                  hidden: { opacity: 0, y: 6 },
                  show: { opacity: 1, y: 0 },
                }}
                className="text-sm"
              >
                <span className="font-mono">{r.t.toFixed(2)}ms</span> —{" "}
                <span className={r.kind === "micro" ? "text-emerald-700" : "text-indigo-700"}>
                  {r.kind}
                </span>{" "}
                <span className="opacity-80">({r.label})</span>
              </motion.li>
            ))}
          </motion.ol>
        )}
      </AnimatePresence>

      {/* Animated film-strip timeline */}
      <div
        className="relative h-16 border rounded p-2 overflow-hidden"
        style={{
          // simple “film strip” background
          backgroundImage:
            "repeating-linear-gradient(90deg, rgba(0,0,0,0.03) 0 8px, transparent 8px 16px)",
        }}
      >
        <div className="absolute left-2 right-2 top-1/2 h-px bg-gray-200" />
        <div className="flex gap-2 items-center h-full">
          <AnimatePresence initial={false}>
            {records?.map((r, i) => (
              <motion.div
                key={`${r.label}-${i}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ delay: i * 0.06 }}
                title={`${r.t}ms • ${r.kind} • ${r.label}`}
                className={`rounded px-2 py-1 text-xs border bg-white/70 backdrop-blur-sm ${
                  r.kind === "micro" ? "border-emerald-400" : "border-indigo-400"
                }`}
              >
                {r.label}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      <p className="text-sm text-gray-600">
        Microtasks (Promise.then/queueMicrotask) flush before macrotasks (setTimeout) in the same
        tick.
      </p>
    </div>
  );
}
