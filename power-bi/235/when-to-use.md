---
plane: PowerBI
spotultra_id: "235"
operation_id: GoalValues_(Preview)_GetByID
capability: scorecards-goals/goal-values/get
method: GET
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/goalValues({timestamp})
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 235 — GoalValues_(Preview)_GetByID

## Use this when

- You already know the specific date of a check-in and want its details without pulling the goal's entire history.
- You want to confirm the exact value, target, and status recorded for a goal on one particular day.
- You want that single check-in's attached notes alongside its numbers; this call always includes them (`$expand=notes`).
- You're verifying a check-in's contents right after creating or updating it for that date.
