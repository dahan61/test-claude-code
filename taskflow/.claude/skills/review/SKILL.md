# /review

## Description
Review staged changes for correctness, security, and test coverage.

## Trigger
Invoked via `/review`.

## Behavior
1. Run `git diff --staged` to inspect all staged changes.
2. Analyze each changed file for:
   - **Correctness**: logical errors, incorrect assumptions, off-by-one errors.
   - **Security**: missing Zod validation on API inputs, raw SQL queries, leaked credentials, missing auth checks.
   - **Test coverage**: does the change include or need accompanying tests?
3. For each issue found, report:
   - **File**: relative path
   - **Line**: line number
   - **Severity**: CRITICAL / HIGH / MEDIUM / LOW
   - **Description**: what is wrong
   - **Fix**: concrete suggestion to resolve

## Output Format
```
### Review Report

**Issue 1** — CRITICAL
  File: packages/api/src/routes/tasks.ts
  Line: 42
  Problem: req.body.status is not validated — attacker can inject arbitrary strings
  Fix: Add z.enum(["todo", "in-progress", "done"]) to the Zod schema

**Issue 2** — MEDIUM
  ...
```
