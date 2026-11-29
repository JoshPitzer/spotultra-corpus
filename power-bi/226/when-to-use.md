---
plane: PowerBI
spotultra_id: "226"
operation_id: Goals_(Preview)_PatchByID
capability: scorecards-goals/goals/update
method: PATCH
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 226 — Goals_(Preview)_PatchByID

## Use this when

- You need to change an existing goal's name, description, or dates without recreating it.
- You want to move a goal to a different place in the scorecard's hierarchy by changing its `parentId`.
- You want to change how a goal's values or dates are displayed by updating its format strings.
- You need to add or change the status rules defined on an existing goal.
- You're correcting a goal's properties after noticing they were set incorrectly at creation.
