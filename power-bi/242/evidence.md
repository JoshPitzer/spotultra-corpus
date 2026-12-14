---
plane: PowerBI
spotultra_id: "242"
operation_id: GoalsStatusRules_(Preview)_Post
capability: scorecards-goals/goal-status-rules/set
method: POST
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/statusRules
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 242 — GoalsStatusRules_(Preview)_Post

## Spec source

`tools/sources/authoring/scorecards-goals/actions/goal-status-rules.json` — the operation located by `"x-spotultra-spotultra-id": "242"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/scorecards-goals/actions/goal-status-rules.json` (spec record)

Creates or updates status rules of a goal. (`paths["/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/statusRules"]["post"].summary`)
Required Scope: Dataset.ReadWrite.All. (`paths["/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/statusRules"]["post"].description`)
The operation's own summary — "Creates or updates status rules of a goal" (`paths["/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/statusRules"]["post"].summary`) — together with the request requiring only `defaultOutput` (with `rules` optional) indicates this operation fully defines the goal's status rules in one call: calling it again replaces whatever status rules previously existed with the new request body, rather than being restricted to first-time creation only or merging in partial changes.

### https://learn.microsoft.com/en-us/rest/api/power-bi/goals-status-rules(preview)/post

Interface: `POST https://api.powerbi.com/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/statusRules`.
URI parameters: `goalId` (path, required, string uuid); `groupId` (path, required, string uuid); `scorecardId` (path, required, string uuid).
Request body (`Goals.Rules.GoalStatusRulesUpdateRequest`): `defaultOutput` (required, integer int32) — the status ID applied when no rule matches; `rules` (optional, array of `Goals.Rules.Rule_1OfInt32`) — the list of rules, each with `conditions` and an `output` status ID.
Response `200 OK` returns `Goals.Rules.GoalStatusRules` — the updated status rules definition, including `defaultOutput`, `goalObjectId`, `lastModifiedTime`, `rules`, and `scorecardObjectId`.

## Default status source

`tools/sources/authoring/scorecards-goals/actions/goal-status-rules.json` defines the six default status codes in `definitions.Goals.Rules.GoalStatusRulesUpdateRequest.properties.defaultOutput.description`: 0 Not started, 1 On track, 2 At risk, 3 Behind, 4 Overdue, and 5 Completed. Ruling M-PBI-STATUS-RULES-DEFAULT offers these documented integer choices without requiring a status-definition discovery list.
