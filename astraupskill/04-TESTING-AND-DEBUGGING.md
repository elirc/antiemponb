# Debug percentages and write boundaries

Run node --experimental-vm-modules --test tests/onboarding-progress-runtime.test.mjs from the project root. The loader evaluates the real service and substitutes only its relative Prisma import. The fake client records query arguments and update data, so an unexpected percentage can be traced back to task statuses rather than a copied implementation.

Check rounding separately from status decisions: 67 is Math.round of two thirds, not a stored decimal. Check property presence for timestamps rather than comparing a fabricated clock. The explicit-client test supplies a different client and asserts that the default adapter was untouched. Neither this check nor a successful callback proves database commit, isolation, or authorization.

## A second lab that fails as committed — on purpose, study it

`node --experimental-vm-modules --test tests/app-error.test.mjs` passes one test and fails the other: `assert.ok(e instanceof Error)` is false, even though `AppError extends Error` (`backend/src/shared/errors/AppError.ts`). This is the **cross-realm `instanceof` problem**: the loader evaluates the TypeScript inside a `vm.createContext` whose `Error` global is a *different object* from the host realm's `Error`, so an instance constructed in the vm realm does not satisfy host-realm `instanceof`. The same trap appears in real systems at iframe, worker and vm boundaries.

Two exercises, both checkable:
1. Explain why test 1 passes while test 2 fails (hint: test 1 asserts only own properties; test 2 crosses the realm boundary with `instanceof`).
2. Make test 2 pass *without touching the test or the production class*: the loader accepts a `globals` option (`tests/helpers/load-typescript.mjs:8-10`) that injects host values into the context — decide what to pass and why that makes `extends Error` chain to the host constructor. **Check**: `# pass 2`. Then write one sentence on what this implies for the production `errorMiddleware`'s `err instanceof AppError` branch when code is bundled or loaded across realms.
