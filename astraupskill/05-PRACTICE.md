# Practice before reading answers

First predict the return and update payload for one SKIPPED task and two NOT_STARTED tasks. Include whether status and completedAt appear when the case is already COMPLETED. Then predict an empty task list for that same case, separating return value from persisted state.

Next extend the fixture with all tasks complete and an old completion date. Write an assertion that catches accidental timestamp replacement without relying on exact current time. Finally propose a concurrent experiment where a task changes between the list query and case update. Identify the two persisted values you would inspect and explain why an adapter-only unit test cannot prove the resulting database invariant.
