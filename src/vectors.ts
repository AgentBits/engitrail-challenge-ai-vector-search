// Vector maths for embeddings, and a slow search that is obviously right.
import { matchesFilter, type Filter, type Metadata } from "./filters.ts";

/** The sum of a[i] * b[i]. The vectors must have the same length (not checked here). */
export function dot(a: number[], b: number[]): number {
  // TODO
  void a;
  void b;
  throw new Error("dot isn't built yet");
}

/** The vector's length: the square root of dot(v, v). */
export function norm(v: number[]): number {
  // TODO
  void v;
  throw new Error("norm isn't built yet");
}

/** dot(a, b) / (norm(a) * norm(b)), from -1 to 1. Throws a RangeError if either is all zeros. */
export function cosine(a: number[], b: number[]): number {
  // TODO
  void a;
  void b;
  throw new Error("cosine isn't built yet");
}

export interface Entry {
  id: string;
  vector: number[];
  metadata: Metadata;
}

export interface SearchResult {
  id: string;
  score: number;
  metadata: Metadata;
}

export interface SearchOptions {
  k: number;
  filter?: Filter;
}

/**
 * The reference search: the cosine of the query with every entry that matches the filter, sorted
 * by score (highest first; ties by id in plain string order), first k. k of 0 gives [].
 */
export function bruteForceSearch(
  entries: Entry[],
  query: number[],
  options: SearchOptions,
): SearchResult[] {
  // TODO
  void entries;
  void query;
  void options;
  void matchesFilter;
  throw new Error("bruteForceSearch isn't built yet");
}
