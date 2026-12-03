import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { CV_PUBLIC_PATH, isCvAvailable } from "../cv";

describe("isCvAvailable", () => {
  it("is false when the CV file is missing", () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "cv-"));
    expect(isCvAvailable(dir)).toBe(false);
  });
  it("is true when the CV file exists", () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "cv-"));
    const file = path.join(dir, CV_PUBLIC_PATH);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, "%PDF-1.4");
    expect(isCvAvailable(dir)).toBe(true);
  });
});
