# /test-gen

## Description
Generate Vitest unit tests for a given source file.

## Trigger
Invoked via `/test-gen <file-path>`.

## Arguments
- `file-path` (required): Path to the source file to generate tests for.

## Behavior
1. Read the source file to understand its exports and logic.
2. Generate a Vitest test file **next to the source file** with `{name}.test.ts` naming.
3. Tests must cover:
   - **Happy path**: normal inputs produce expected outputs.
   - **Edge cases**: empty inputs, boundary values, nullish values.
   - **Error cases**: invalid inputs throw or return expected errors.
4. Mock dependencies (Prisma client, etc.) using `vi.mock()`.
5. After writing the test file, run `npm test` to verify they pass.
6. If tests fail, read the output, fix the tests, and re-run until all pass.

## Output
- The created test file path
- Summary of test cases and their results
