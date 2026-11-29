---
plane: PowerBI
spotultra_id: "241"
operation_id: GoalsStatusRules_(Preview)_Get
capability: scorecards-goals/goal-status-rules/get
method: GET
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/statusRules
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 241 — GoalsStatusRules_(Preview)_Get

## Spec source

`tools/sources/authoring/scorecards-goals/actions/goal-status-rules.json` — the operation located by `"x-spotultra-spotultra-id": "241"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/scorecards-goals/actions/goal-status-rules.json` (spec record)

Returns status rules of a goal. (`paths["/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/statusRules"]["get"].summary`)
Required Scope: Dataset.Read.All or Dataset.ReadWrite.All. (`paths["/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/statusRules"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/goals-status-rules(preview)/get

Interface: `GET https://api.powerbi.com/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/statusRules`.
URI parameters: `goalId` (path, required, string uuid); `groupId` (path, required, string uuid); `scorecardId` (path, required, string uuid).
Response `200 OK` returns `Goals.Rules.GoalStatusRules` — the status rules object, containing `defaultOutput` (the status ID applied when no rule matches: 0 Not started, 1 On track, 2 At risk, 3 Behind, 4 Overdue, 5 Completed), `goalObjectId`, `lastModifiedTime`, `rules` (array of `Goals.Rules.Rule_1OfInt32`, each with `conditions` and an `output` status ID), and `scorecardObjectId`. Each rule condition (`Goals.Rules.RuleCondition`) is either an `expression` string or a `fieldComparison` (`Goals.Rules.FieldComparison`: a `field` name such as `Timestamp`, `Value`, or `Change`, a comparison `operator` — Equal, GreaterThan, GreaterThanOrEqual, LessThan, LessThanOrEqual — and a `value`, which may itself reference a percentage of another field via `Goals.Rules.PercentOf`).
