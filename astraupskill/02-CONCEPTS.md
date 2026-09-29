# Derived values and historical fields

Progress percentage is derived data, while completedAt records history. Recomputing percentage does not mean every related column should be overwritten. The service preserves an existing completion timestamp even when tasks reopen, and it avoids replacing that timestamp on repeated completion.

An empty set illustrates another distinction: a return value can differ from stored state. Returning zero does not reset a previously stored percentage because that branch performs no case update. Discuss whether product behavior should retain or clear the old value before changing the implementation. The service also assumes a case exists after a nonempty task read; the lab does not invent a missing-case domain error that this source does not provide.
