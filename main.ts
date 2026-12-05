import { mkdirSync, writeFileSync } from "node:fs";

// Nightshift tagline contest — v2 (revised).
// v1 said "counts every x402 agent payment"; v2 uses the spec's own verb
// ("measures") and the exact phrase "real x402 agent-payments economy",
// and sharpens the honesty angle to "publishes every correction".
const TAGLINE =
  "Nightshift measures the real x402 agent-payments economy on-chain \u2014 and publishes every correction.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TAGLINE, "utf8");
