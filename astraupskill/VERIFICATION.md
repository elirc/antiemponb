# Verification boundaries

Five cases execute the actual progress service: rounded percentage and query scope, empty-task early return, first and repeated completion, reopening with historical timestamp preservation, and explicit-client late failure. The source snapshot is [the original service](snapshots/onboardingProgress.service.ts.original.txt). No production implementation changed.

The evidence covers service control flow and exact adapter payloads. It does not execute Prisma, HTTP authorization, database locks, task mutation routes or concurrent recalculation. Missing cases after a nonempty task query are not modeled as a safe domain response. The empty-task branch intentionally documents current behavior instead of silently changing product policy. Use the runtime command in the debugging chapter and read terminal results alongside these limits.

## Astra execution evidence

The captured focused production-source suite executed 5 tests: all passed, zero failed and zero skipped. Read the [captured output](evidence/crud-b08-astra-runtime.log) and [exact command and limits](evidence/results.json). Earlier check records remain preserved in the workspace.
