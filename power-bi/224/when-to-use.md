---
plane: PowerBI
spotultra_id: "224"
operation_id: Goals_(Preview)_DeleteByID
capability: scorecards-goals/goals/delete
method: DELETE
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 224 — Goals_(Preview)_DeleteByID

## Use this when

- You know exactly which goal, by its ID, needs to be permanently removed from a scorecard.
- A goal is no longer relevant — for example, its objective has been abandoned or superseded — and it should be taken off the scorecard entirely.
- You're cleaning up a scorecard's goal hierarchy by removing an individual goal that was created by mistake or for testing.
- You want the goal, along with its own record, gone from the scorecard rather than merely hidden, updated, or disconnected from its data source.
