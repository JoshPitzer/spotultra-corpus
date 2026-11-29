---
plane: PowerBI
spotultra_id: "241"
operation_id: GoalsStatusRules_(Preview)_Get
capability: scorecards-goals/goal-status-rules/get
method: GET
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/statusRules
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 241 — GoalsStatusRules_(Preview)_Get

## Operation

GET `/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/statusRules` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation returns the status rule definitions currently configured on one specific goal within one specific scorecard. Status rules are the conditions that automatically determine which status — Not started, On track, At risk, Behind, Overdue, or Completed — a goal's check-ins are assigned, based on comparing a field like `Value`, `Timestamp`, or `Change` against a threshold, or against a percentage of another field.

The response describes each rule's conditions and the status it produces when those conditions are met, plus the `defaultOutput` status applied whenever no rule's conditions match.

## What it returns or changes

The response is a `Goals.Rules.GoalStatusRules` object: `defaultOutput` (the fallback status ID), `goalObjectId`, `scorecardObjectId`, `lastModifiedTime`, and `rules` — an array where each rule has a list of `conditions` (each either a raw `expression` string or a structured `fieldComparison` of a field, an operator, and a value) and the `output` status produced when the rule's conditions are satisfied. This is a read-only call: it changes no tenant state and takes no request body.

## Who can call it and at what scope

Results are scoped to the status rules of one specific goal, identified by `goalId`, within one specific scorecard, identified by `scorecardId`, within one specific named workspace (group) identified by `groupId` in the path — not tenant-wide. The caller needs the delegated scope Dataset.Read.All or Dataset.ReadWrite.All.

## Limitations

None stated beyond the required scope. This is a Preview operation, as indicated by "(Preview)" in its name.
