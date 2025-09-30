import { expect } from "vitest";
import "@testing-library/jest-dom";

// Make expect available globally for jest-dom
(globalThis as any).expect = expect;
