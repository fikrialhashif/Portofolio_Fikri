import { describe, expect, it } from "vitest";
import { ribbonIndices, ribbonVertices } from "../ribbon";

describe("ribbon", () => {
  it("melebarkan tali vertikal ke kiri-kanan dengan lebar yang diminta", () => {
    const { positions, uvs } = ribbonVertices(
      [
        { x: 0, y: 1, z: 0 },
        { x: 0, y: 0, z: 0 },
      ],
      0.2,
      0.5,
    );
    // Titik pertama: dua verteks berjarak 0.2 secara horizontal.
    expect(Math.abs(positions[0] - positions[3])).toBeCloseTo(0.2);
    expect(positions[1]).toBeCloseTo(1);
    // v mengikuti panjang tali: panjang 1 dengan ubin 0.5 = dua ulangan.
    expect(uvs[1]).toBeCloseTo(0);
    expect(uvs[0]).toBe(1);
    expect(uvs[5]).toBeCloseTo(-2);
  });
  it("membuat dua segitiga per ruas", () => {
    expect(ribbonIndices(3)).toHaveLength(12);
    expect(ribbonIndices(1)).toHaveLength(0);
  });
});
