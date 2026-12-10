// An in-memory vector index: add, update and delete embeddings, and find the nearest ones.
import type { Metadata } from "./filters.ts";
import type { Entry, SearchOptions, SearchResult } from "./vectors.ts";

export type VectorIndexErrorKind =
  | "dimension" // the vector's length isn't the index's dimensions, or bad dimensions
  | "zero_vector" // every number is 0, so it has no direction
  | "invalid" // a value that isn't a finite number
  | "duplicate"; // add() with an id that's already there

export class VectorIndexError extends Error {
  readonly kind: VectorIndexErrorKind;
  constructor(kind: VectorIndexErrorKind, message: string) {
    super(message);
    this.name = "VectorIndexError";
    this.kind = kind;
  }
}

export class VectorIndex {
  readonly dimensions: number;

  /** Throws VectorIndexError "dimension" unless dimensions is a whole number of at least 1. */
  constructor(dimensions: number) {
    // TODO
    this.dimensions = dimensions;
    throw new Error("VectorIndex isn't built yet");
  }

  /** How many entries the index holds. */
  get size(): number {
    // TODO
    throw new Error("size isn't built yet");
  }

  /** Adds a new entry. Throws "duplicate" if the id exists, or the vector's problem. */
  add(id: string, vector: number[], metadata: Metadata = {}): void {
    // TODO
    void id;
    void vector;
    void metadata;
    throw new Error("add isn't built yet");
  }

  /** Adds the entry, or replaces its vector and metadata if the id exists. */
  upsert(id: string, vector: number[], metadata: Metadata = {}): void {
    // TODO
    void id;
    void vector;
    void metadata;
    throw new Error("upsert isn't built yet");
  }

  /** Removes the entry. Returns false if there was nothing to remove. */
  delete(id: string): boolean {
    // TODO
    void id;
    throw new Error("delete isn't built yet");
  }

  /** A copy of the entry as it was given, or undefined. */
  get(id: string): Entry | undefined {
    // TODO
    void id;
    throw new Error("get isn't built yet");
  }

  /**
   * The k entries most similar to `query` by cosine that match the filter: highest score first,
   * ties by id. Must give exactly what bruteForceSearch gives. The query is checked like a vector.
   */
  search(query: number[], options: SearchOptions): SearchResult[] {
    // TODO
    void query;
    void options;
    throw new Error("search isn't built yet");
  }
}
