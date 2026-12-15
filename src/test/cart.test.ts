import { describe, it, expect } from "vitest";
import { addLine, setQty, subtotal } from "@/lib/cart";

describe("cart", () => {
  it("merges the same product, size and variant into one line", () => {
    let c = addLine([], "a", "S", "Gold", 1);
    c = addLine(c, "a", "S", "Gold", 2);
    expect(c).toHaveLength(1);
    expect(c[0]?.qty).toBe(3);
  });
  it("keeps different sizes as separate lines", () => {
    const c = addLine(addLine([], "a", "S", "Gold", 1), "a", "L", "Gold", 1);
    expect(c).toHaveLength(2);
  });
  it("removes a line when quantity drops to zero", () => {
    const c = addLine([], "a", "S", "Gold", 1);
    expect(setQty(c, c[0]!.key, 0)).toHaveLength(0);
  });
  it("computes subtotal from price times quantity", () => {
    const c = addLine(addLine([], "a", "S", "G", 2), "b", "S", "G", 1);
    expect(subtotal(c, (id) => (id === "a" ? 1000 : 500))).toBe(2500);
  });
});
