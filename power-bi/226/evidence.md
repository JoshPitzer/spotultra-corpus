---
plane: PowerBI
spotultra_id: "226"
operation_id: Goals_(Preview)_PatchByID
capability: scorecards-goals/goals/update
method: PATCH
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 226 — Goals_(Preview)_PatchByID

## Spec source

`tools/sources/authoring/scorecards-goals/actions/goals.json` — the operation located by `"x-spotultra-spotultra-id": "226"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/scorecards-goals/actions/goals.json` (spec record)

"Updates a goal by ID." (`paths["/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})"]["patch"].summary`)
Required Scope: Dataset.ReadWrite.All. (`paths["/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})"]["patch"].description`)
Response `200 OK`: `Goal` — "The patched goal object." (`paths["/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})"]["patch"].responses["200"].description`)
Note: the operation is described as updating "a goal by ID" (`paths["/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})"]["patch"].summary`) — it is separate from the `DeleteGoalCurrentValueConnection` and `DeleteGoalTargetValueConnection` operations, which disconnect only one specific value connection on the goal, and from `RefreshGoalCurrentValue`/`RefreshGoalTargetValue`, which schedule a refresh through the goal's existing connections rather than editing the goal's own fields directly.

### https://learn.microsoft.com/en-us/rest/api/power-bi/goals(preview)/patch-by-id

Interface: `PATCH https://api.powerbi.com/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})`.
URI parameters: all three are required uuid strings in the path — `goalId` names the goal, `groupId` the workspace and `scorecardId` the scorecard.
Request Body: the full `Goal` schema is accepted for the patch — `aggregations`, `completionDate`, `createdTime`, `datesFormatString`, `description`, `goalValues`, `hasStatusRules`, `id`, `lastModifiedTime`, `level`, `name`, `notesCount`, `parentId`, `permissions`, `rank`, `scorecardId`, `startDate`, `statusRules`, `valuesFormatString`.
