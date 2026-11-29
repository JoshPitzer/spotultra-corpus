---
plane: PowerBI
spotultra_id: "225"
operation_id: Goals_(Preview)_GetByID
capability: scorecards-goals/goals/get
method: GET
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 225 — Goals_(Preview)_GetByID

## Use this when

- You already know a goal's ID and want its current details without pulling the entire scorecard's goal list.
- You want to check one goal's name, dates, description, or format strings before deciding whether to update it.
- You need to see whether a specific goal currently has status rules defined.
- You want a single goal's current permission level or notes count as a quick check.
- You're confirming a goal's properties right after creating, updating, or refreshing it.
