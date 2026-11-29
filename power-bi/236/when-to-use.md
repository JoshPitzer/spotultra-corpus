---
plane: PowerBI
spotultra_id: "236"
operation_id: GoalValues_(Preview)_PatchByID
capability: scorecards-goals/goal-values/update
method: PATCH
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/goalValues({timestamp})
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 236 — GoalValues_(Preview)_PatchByID

## Use this when

- A check-in for a specific date was recorded with the wrong value, target, or status, and it needs correcting.
- You want to add a forecast or trend figure to a check-in that was created without one.
- You need to update a previously recorded check-in's status as a goal's assessment changes after the fact.
- You're revising a specific dated snapshot rather than adding a brand-new one for a different date.
