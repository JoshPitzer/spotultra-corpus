---
plane: PowerBI
spotultra_id: "224"
operation_id: Goals_(Preview)_DeleteByID
capability: scorecards-goals/goals/delete
method: DELETE
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 224 — Goals_(Preview)_DeleteByID

## Spec source

`tools/sources/authoring/scorecards-goals/actions/goals.json` — the operation located by `"x-spotultra-spotultra-id": "224"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/scorecards-goals/actions/goals.json` (spec record)

"Deletes a goal from a scorecard by goal ID." (`paths["/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})"]["delete"].summary`)
Required Scope: Dataset.ReadWrite.All. (`paths["/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})"]["delete"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/goals(preview)/delete-by-id

Interface: `DELETE https://api.powerbi.com/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})`.
URI parameters: all three are required uuid strings in the path — `goalId` names the goal, `groupId` the workspace and `scorecardId` the scorecard.
Response: `204 No Content` — "Empty response".
