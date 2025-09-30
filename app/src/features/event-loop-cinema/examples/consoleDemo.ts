// src/features/event-loop-cinema/examples/consoleDemo.ts

export function runConsoleDemo() {
    console.log("=== Console Demo Start ===");
  
    console.log("script start");
  
    setTimeout(() => console.log("timeout (macrotask)"), 0);
  
    Promise.resolve().then(() => console.log("promise.then (microtask)"));
  
    queueMicrotask(() => console.log("queueMicrotask (microtask)"));
  
    console.log("script end");
  
    console.log("=== Console Demo End ===");
  }
  