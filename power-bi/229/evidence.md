---
plane: PowerBI
spotultra_id: "229"
operation_id: Goals_(Preview)_GetRefreshHistory
capability: scorecards-goals/goals/get-refresh-history
method: GET
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/GetRefreshHistory()
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 229 — Goals_(Preview)_GetRefreshHistory

## Spec source

`tools/sources/authoring/scorecards-goals/actions/goals.json` — the operation located by `"x-spotultra-spotultra-id": "229"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/scorecards-goals/actions/goals.json` (spec record)

"Reads refresh history of a connected goal." (`paths["/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/GetRefreshHistory()"]["get"].summary`)
Required Scope: Dataset.Read.All or Dataset.ReadWrite.All. (`paths["/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/GetRefreshHistory()"]["get"].description`)
Response `200 OK`: `GoalRefreshHistories` — "The list of goal refresh history objects" (`paths["/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/GetRefreshHistory()"]["get"].responses["200"].description`), an OData wrapper with `value` (array of `GoalRefreshHistory`).
`GoalRefreshHistory` fields: `connectionType` (`GoalValueType` enum: Current, Target, Status), `goalId`, `message` ("The verbal description of the status of the refresh operation" (`definitions["GoalRefreshHistory"].properties.message.description`)), `rootActivityId`, `status` (`GoalProcessingStatus` enum: NotProcessed, Succeeded, Failed, UserNotFound, QueryExecutionError, QueryResultError, BadQueryResultMetadata, EmptyGoalValues, ConnectedDatasetDeleted, UserNotAuthorized, ModelNotFound, ScorecardNotFound), `timestamp` ("The UTC timestamp of the refresh operation" (`definitions["GoalRefreshHistory"].properties.timestamp.description`)).

### https://learn.microsoft.com/en-us/rest/api/power-bi/goals(preview)/get-refresh-history

Interface: `GET https://api.powerbi.com/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/GetRefreshHistory()`.
URI parameters: all three are required uuid strings in the path — `goalId` names the goal, `groupId` the workspace and `scorecardId` the scorecard.
Sample response returns a `value` array that can hold several entries for one goal, each carrying `connectionType` (a `GoalValueType` string: `Current`, `Target` or `Status`), `status` (a `GoalProcessingStatus` string), a date-time `timestamp` and a `message` string, all optional in the contract.
