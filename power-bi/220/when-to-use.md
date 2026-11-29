---
plane: PowerBI
spotultra_id: "220"
operation_id: Scorecards_(Preview)_PatchByID
capability: scorecards-goals/scorecards/update
method: PATCH
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 220 — Scorecards_(Preview)_PatchByID

## Use this when

- You want to rename an existing scorecard or change its description.
- You want to change which columns (Name, Owner, Status, Value, Progress, DueDate, Notes) are shown on a scorecard.
- You want to change the permission level recorded on an existing scorecard.
- You need to update a scorecard's properties after it was created, without recreating it.
- You want the full updated scorecard object returned immediately after making the change, to confirm it took effect.
