import { readFile } from "node:fs/promises";

const config = JSON.parse(
  await readFile(new URL("../config/state.json", import.meta.url), "utf8")
);

const state = {
  system: config.architecture,
  version: config.version,
  timestamp: new Date().toISOString(),
  nodes: config.nodes,
  safeguards: config.bridge,
  status: "INITIALIZED"
};

console.log(JSON.stringify(state, null, 2));
