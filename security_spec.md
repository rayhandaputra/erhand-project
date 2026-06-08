# Security Specification for Erhand Nurative Projects

## Data Invariants
1. A project must have an ownerId that matches the authenticated user.
2. A task must belong to a valid project ID that belongs to the user.
3. Timestamps (createdAt, updatedAt) must be set using server time.
4. Status transitions should follow a logical flow, though for this MVP we allow direct updates by owner.
5. Task order must be a number to support drag-and-drop.

## The "Dirty Dozen" Payloads (Deny Cases)
1. Creating a project with someone else's `ownerId`.
2. Updating a project's `ownerId` to hijack it.
3. Creating a task in a project the user doesn't own.
4. Updating a project without providing the required `updatedAt` server timestamp.
5. Injecting a 1MB string into the project name (Resource Poisoning).
6. Setting an invalid status (e.g., "FINISHED" instead of "COMPLETED").
7. Listing all projects without being signed in.
8. Deleting a project owned by another user.
9. Creating a task with a negative `order` or extremely large number.
10. Modifying `createdAt` field on update.
11. Reading PII of other users (though not explicitly in this blueprint, it's a pillar).
12. Creating a task with an ID that doesn't follow regex guards.

## Test Runner (Logic Overview)
The `firestore.rules` will be verified against these invariants. Users can only access their own data.
