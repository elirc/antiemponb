# Trace a late write failure

Supply an explicit client whose task query returns one COMPLETED row and whose case query returns IN_PROGRESS with no completion date. Make its case update throw write unavailable. Predict the promise rejection and verify the default prisma adapter records no calls.

The trace reaches task read, case read, payload construction and attempted case write. A returned percentage never reaches the caller because the awaited write rejects first. This observation does not tell us whether a real provider partially committed anything. For a follow-up database exercise, wrap recalculation in the application's actual transaction and inspect the stored case after an injected failure. Keep that proposed integration experiment distinct from the executed unit trace.
