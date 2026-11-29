---
plane: PowerBI
spotultra_id: "221"
operation_id: Scorecards_(Preview)_MoveGoals
capability: scorecards-goals/scorecards/move-goals
method: POST
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/MoveGoals()
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 221 — Scorecards_(Preview)_MoveGoals

## Spec source

`tools/sources/authoring/scorecards-goals/actions/scorecards.json` — the operation located by `"x-spotultra-spotultra-id": "221"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/scorecards-goals/actions/scorecards.json` (spec record)

Moves goals within the scorecard. Changes their ranks and parents. (`paths["/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/MoveGoals()"]["post"].summary`)
Required Scope: Dataset.ReadWrite.All. (`paths["/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/MoveGoals()"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/scorecards(preview)/move-goals

Interface: `POST https://api.powerbi.com/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/MoveGoals()`.
URI parameters: `groupId` (path, required, string uuid); `scorecardId` (path, required, string uuid).
Request body (`GoalsMoveRequest`): `goalToMove`, `newParent`, `newPrevious` and `newNext` are all `GoalRankValidationInfo` objects, each carrying `goalId` and `currentParentId`. `goalToMove` is required: it gives the rank-validation details of the goal being relocated, which shows that the caller knows where that goal sits now. The other three are optional and give the same kind of details for the goal that becomes its parent, the sibling that will come before it and the sibling that will come after it.
Response: `204 No Content` — empty response.
Two examples are documented, one that moves a goal under a different parent and one that reverses the ranks of goals; both return status 204.
