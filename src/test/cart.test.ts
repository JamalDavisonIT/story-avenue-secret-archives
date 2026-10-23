import { describe, expect, it } from "vitest";
import { cartSubtotal } from "@/lib/cart";

describe("cart pricing", () => {
  it("uses the $16.99 sale price for Marauders Vol. 1", () => {
    expect(cartSubtotal([{ slug: "marauders-vol-1", qty: 2 }])).toBeCloseTo(33.98);
  });
  it("prices M Standard Edition at $19.99", () => {
    expect(cartSubtotal([{ slug: "m-standard-edition", qty: 1 }])).toBeCloseTo(19.99);
  });
});
