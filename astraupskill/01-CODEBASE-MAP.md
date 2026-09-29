# From task rows to case write

recalculateOnboardingProgress accepts caseId and an optional transaction client, defaulting to the imported prisma singleton. It queries onboardingTask.findMany with onboardingCaseId. With no tasks it returns zero immediately. Otherwise COMPLETED and SKIPPED rows count toward Math.round(completed / total * 100).

The service next reads the case status and completedAt. It always prepares progressPercent for nonempty task sets. At100 it marks COMPLETED and adds a timestamp only if absent. Below100 it changes an already completed case to IN_PROGRESS without clearing history. onboardingCase.update receives the same case id. The runtime fixture records these calls; it does not open a transaction merely because a client argument is named tx.
