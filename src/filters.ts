// Metadata filters, such as { category: "garden", year: { gte: 2022 } }.

export type Value = string | number | boolean;
export type Metadata = Record<string, Value>;

/**
 * One condition on a field:
 * - a value: the field equals it (===);
 * - { in: [...] }: the field equals one of them;
 * - { gte?, lte? }: the field is a number within the bounds given (inclusive).
 */
export type Condition = Value | { in: Value[] } | { gte?: number; lte?: number };
/** Every condition must hold. {} matches everything. */
export type Filter = Record<string, Condition>;

/** Whether `metadata` passes every condition. A field that's missing never matches. */
export function matchesFilter(metadata: Metadata, filter: Filter = {}): boolean {
  // TODO
  void metadata;
  void filter;
  throw new Error("matchesFilter isn't built yet");
}
