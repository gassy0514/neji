import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

test("AC-24: 同一シード再生成でバイト完全一致（物理シミュレーション込み）", () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "neji-gen-test-"));
  const outA = path.join(tmpDir, "a.js");
  const outB = path.join(tmpDir, "b.js");

  try {
    const commonArgs = [
      "tools/generate-stages.mjs",
      "--seed",
      "12345",
      "--band",
      "1",
      "--limit",
      "2",
      "--trials",
      "25",
    ];
    execFileSync(process.execPath, [...commonArgs, "--out", outA], { encoding: "utf8" });
    execFileSync(process.execPath, [...commonArgs, "--out", outB], { encoding: "utf8" });

    const bufA = fs.readFileSync(outA);
    const bufB = fs.readFileSync(outB);
    assert.equal(bufA.equals(bufB), true);
    const text = bufA.toString("utf8");
    assert.equal(text.includes("elapsedMs"), false);
    assert.equal(text.includes("generatedAt"), false);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});
