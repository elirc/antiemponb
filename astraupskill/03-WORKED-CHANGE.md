# Work through two of three tasks

Set tasks to COMPLETED, SKIPPED and IN_PROGRESS, with case status IN_PROGRESS and no completion date. Two rows count as finished, so the result rounds to67. The expected write is {where:{id:'case1'},data:{progressPercent:67}}. There is no status or completedAt property in that payload.

The runtime case asserts both the task filter and the selected case fields before checking the exact update payload. Now change the last task to COMPLETED. Predict100, a COMPLETED status and a new timestamp. Compare this with an already dated case, where completedAt is omitted to preserve history. These are exercises over existing production behavior; the delivered change adds executable teaching material, not a new progress algorithm.
