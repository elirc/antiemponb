# Derived onboarding progress

Study [OnboardingProgressService](../backend/src/modules/onboardingCases/onboardingProgress.service.ts), which turns task rows into a stored case percentage and lifecycle status. The [runtime lab](../tests/onboarding-progress-runtime.test.mjs) loads the existing implementation with a Prisma-shaped adapter. Production behavior is unchanged.

Run the lab with `node --experimental-vm-modules --test tests/onboarding-progress-runtime.test.mjs` from the repo root — the flag is required because the loader (`tests/helpers/load-typescript.mjs`) evaluates the real TypeScript through `vm.SourceTextModule`; expect `# pass 5`. (Plain `node --test` fails all five with `vm.SourceTextModule is not a constructor` — worth seeing once.)

This workshop combines arithmetic prediction, payload inspection, a history-preservation exercise and failure tracing. Begin with COMPLETED, SKIPPED and IN_PROGRESS tasks. Then compare a newly complete case with a previously completed case whose tasks reopen. The important distinction is between returning a number and persisting a case update: the empty-task branch returns zero without writing. The tests make that boundary explicit instead of claiming database correctness from an in-memory adapter.
