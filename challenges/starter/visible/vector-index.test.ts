import { expect, it } from "vitest";
import { VectorIndex, VectorIndexError } from "../../../src/vector-index";

it("finds the nearest vector first", () => {
  const index = new VectorIndex(3);
  index.add("north", [0, 1, 0]);
  index.add("east", [1, 0, 0]);
  index.add("north-east", [1, 1, 0]);
  const results = index.search([0.1, 1, 0], { k: 2 });
  expect(results.map((r) => r.id)).toEqual(["north", "north-east"]);
});

it("only returns entries that match the filter", () => {
  const index = new VectorIndex(2);
  index.add("a", [1, 0], { category: "garden" });
  index.add("b", [1, 0.1], { category: "kitchen" });
  const results = index.search([1, 0], { k: 5, filter: { category: "kitchen" } });
  expect(results.map((r) => r.id)).toEqual(["b"]);
});

it("refuses a vector of the wrong size", () => {
  const index = new VectorIndex(3);
  expect(() => index.add("x", [1, 2])).toThrow(VectorIndexError);
});
