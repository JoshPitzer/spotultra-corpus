---
plane: PowerBI
spotultra_id: "236"
operation_id: GoalValues_(Preview)_PatchByID
capability: scorecards-goals/goal-values/update
method: PATCH
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/goalValues({timestamp})
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 236 — GoalValues_(Preview)_PatchByID

## Spec source

`tools/sources/authoring/scorecards-goals/actions/goal-values.json` — the operation located by `"x-spotultra-spotultra-id": "236"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/scorecards-goals/actions/goal-values.json` (spec record)

"Updates a goal value check-in by a UTC date timestamp." (`paths["/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/goalValues({timestamp})"]["patch"].summary`)
Required Scope: Dataset.ReadWrite.All. (`paths["/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/goalValues({timestamp})"]["patch"].description`)
Response `200 OK`: `GoalValue` — "The updated goal value check-in." (`paths["/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/goalValues({timestamp})"]["patch"].responses["200"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/goal-values(preview)/patch-by-id

Interface: `PATCH https://api.powerbi.com/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/goalValues({timestamp})`.
URI parameters, each required and passed in the path: `goalId`, `groupId` and `scorecardId` are uuid strings naming the goal, the workspace and the scorecard, and `timestamp` (date string) picks out the goal value by its timestamp.
Request Body: the full `GoalValue` schema is accepted for the patch — `createdTime`, `forecast`, `goalId`, `lastModifiedTime`, `notes`, `scorecardId`, `status`, `target`, `targetDisplayString`, `timestamp`, `trend`, `value`, `valueDisplayString`.
