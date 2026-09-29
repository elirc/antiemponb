# Derived onboarding progress

Study [OnboardingProgressService](../backend/src/modules/onboardingCases/onboardingProgress.service.ts), which turns task rows into a stored case percentage and lifecycle status. The [runtime lab](../tests/onboarding-progress-runtime.test.mjs) loads the existing implementation with a Prisma-shaped adapter. Production behavior is unchanged.

This workshop combines arithmetic prediction, payload inspection, a history-preservation exercise and failure tracing. Begin with COMPLETED, SKIPPED and IN_PROGRESS tasks. Then compare a newly complete case with a previously completed case whose tasks reopen. The important distinction is between returning a number and persisting a case update: the empty-task branch returns zero without writing. The tests make that boundary explicit instead of claiming database correctness from an in-memory adapter.
