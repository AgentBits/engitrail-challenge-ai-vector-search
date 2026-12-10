import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { VectorIndexError } from "../src/vector-index";

const read = (name: string) =>
  JSON.parse(readFileSync(new URL(`../data/${name}`, import.meta.url), "utf8"));

it("ships embeddings and queries of one size, and a typed error", () => {
  const { dimensions, items } = read("items.json") as {
    dimensions: number;
    items: Array<{ id: string; embedding: number[] }>;
  };
  expect(items.length).toBeGreaterThanOrEqual(20);
  for (const item of items) expect(item.embedding).toHaveLength(dimensions);
  for (const q of read("queries.json") as Array<{ embedding: number[] }>)
    expect(q.embedding).toHaveLength(dimensions);
  expect(new VectorIndexError("duplicate", "x").kind).toBe("duplicate");
});
