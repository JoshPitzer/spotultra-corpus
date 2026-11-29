---
plane: PowerBI
spotultra_id: "234"
operation_id: GoalValues_(Preview)_DeleteByID
capability: scorecards-goals/goal-values/delete
method: DELETE
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/goalValues({timestamp})
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 234 — GoalValues_(Preview)_DeleteByID

## Use this when

- You know the exact date of a check-in that needs to be permanently removed from a goal's timeline.
- A check-in was entered by mistake — for example, the wrong date or a duplicate entry — and needs to be taken out.
- You want to remove a single day's snapshot from a goal's history without affecting any other recorded check-in.
- You're cleaning up test or placeholder check-ins that were created while setting up a goal.
