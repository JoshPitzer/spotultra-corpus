---
plane: PowerBI
spotultra_id: "240"
operation_id: GoalsStatusRules_(Preview)_Delete
capability: scorecards-goals/goal-status-rules/delete
method: DELETE
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/statusRules
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 240 — GoalsStatusRules_(Preview)_Delete

## Spec source

`tools/sources/authoring/scorecards-goals/actions/goal-status-rules.json` — the operation located by `"x-spotultra-spotultra-id": "240"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/scorecards-goals/actions/goal-status-rules.json` (spec record)

Removes status rule definitions from a goal. (`paths["/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/statusRules"]["delete"].summary`)
Required Scope: Dataset.ReadWrite.All. (`paths["/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/statusRules"]["delete"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/goals-status-rules(preview)/delete

Interface: `DELETE https://api.powerbi.com/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/statusRules`.
URI parameters: all three are required uuid strings in the path — `goalId` names the goal, `groupId` the workspace and `scorecardId` the scorecard.
Response: `204 No Content` — empty response.
