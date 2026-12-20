// Copyright (c) 2026 Phenomena Labs Ltd. All rights reserved.
// Licensed under Apache-2.0. See LICENSE.

import assert from "node:assert/strict";
import test from "node:test";

import { buildMissionEntry } from "../src/install.mjs";
import { classifyEntry, isRecognizedModernProbeError } from "../src/verify.mjs";

test("verify never falls back to initialize after recognized modern errors", () => {
  assert.equal(isRecognizedModernProbeError(-32020), true);
  assert.equal(isRecognizedModernProbeError(-32021), true);
  assert.equal(isRecognizedModernProbeError(-32022), true);
  assert.equal(isRecognizedModernProbeError(-32601), false);
  assert.equal(isRecognizedModernProbeError(undefined), false);
});

test("recognizes exact installer pins and legacy local entries", () => {
  assert.equal(classifyEntry(buildMissionEntry({ mode: "wrap" })).mode, "local-proxy");
  assert.equal(classifyEntry(buildMissionEntry({ mode: "local" })).mode, "local-stub");
  const mode = spec => classifyEntry({command: "npx", args: ["-y", spec, "serve"]}).mode;
  assert.equal(mode("@gomission/mcp"), "local-stub");
  assert.equal(mode("@gomission/mcp@0.2.3"), "local-stub");
  assert.equal(mode("@gomission/mcp-other@0.2.3"), "custom");
});
