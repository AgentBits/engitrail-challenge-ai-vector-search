# EngiTrail AI challenge: Vector search

A practice challenge from the [EngiTrail](https://engitrail.com) AI track. Level: **Intermediate**.
Interview type: **coding**.

## The problem

Homestead's shop search only matches exact words, so "something to cook with" finds nothing. The
team has turned every product into an **embedding**, a list of numbers where similar meanings sit
close together. Now they need an index that finds the nearest products to a query's embedding,
keeps up as products are added, changed and removed, and respects filters such as "in stock" or
"from 2022 on".

Build three pieces:

- `src/vectors.ts`: dot product, length and cosine similarity, and `bruteForceSearch`, a slow scan
  that is obviously right.
- `src/filters.ts`: metadata filters (equals, one of a list, a number range).
- `src/vector-index.ts`: `VectorIndex`, with add, upsert, delete, get and top-k search. Its results
  must be exactly what the brute-force scan gives.

`data/items.json` has 40 made-up products with 8-number embeddings, and `data/queries.json` has
queries to try.

## Constraints

- No new dependencies.
- Every vector in an index, and every query, has the index's `dimensions`. Zero vectors and values
  that aren't finite numbers are refused with a `VectorIndexError` of the right kind, and nothing
  is stored.
- Results are sorted by score, highest first, with ties broken by id. Scores are cosine similarity.
- The index keeps its own copies: changing an array or object after passing it in, or changing a
  result, never changes the index.
- Keep the exported names and types unchanged.

## Done means

- `search` returns the top `k` matches for the filter, exactly as `bruteForceSearch` does.
- `add` refuses an id that exists (`duplicate`), and `upsert` adds or replaces. `delete` removes an
  entry and returns whether there was one, and deleted entries never come back in results.
- Filters support equality, `{ in: [...] }` and `{ gte, lte }`, all of which must hold. A missing
  field never matches.
- `k` of 0 gives no results, and a `k` larger than the index gives every match.
- The starter tests and the template's own tests pass, and `npm run typecheck` is clean.

## Getting started

New to this? You need [Node.js](https://nodejs.org) 22.18 or newer. Then:

```sh
npm ci
npm test            # the starter tests fail until you build the index
npm run typecheck
```

1. On GitHub, click **Use this template** to make your own copy of this repository.
2. In EngiTrail, open the challenge and connect your copy.
3. Plan your approach on the challenge's Plan board, then build it on the branch EngiTrail
   creates and open a pull request.

When you submit, EngiTrail runs these tests plus extra checks of the same rules on the commit you
submit. Their code isn't shown, so build to the rules above rather than to the tests.
