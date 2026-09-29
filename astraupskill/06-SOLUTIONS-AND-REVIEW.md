# Answers and review criteria

One SKIPPED row out of three gives33. If the case was COMPLETED, the payload includes progressPercent33 and status IN_PROGRESS; completedAt is omitted. An empty list instead returns zero and performs no case read or update, so previous persisted state may remain.

For repeated completion, assert that the payload has no completedAt property when a date already exists. A concurrency experiment should inspect both final task statuses and the stored case percentage after synchronized writes. Reviewers should ask whether recalculation runs inside the caller's transaction and what isolation that client provides. Passing a transaction-shaped object in this lab proves client selection only. Avoid claiming that the service itself starts a transaction.
