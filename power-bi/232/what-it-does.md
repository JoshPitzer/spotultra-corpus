---
plane: PowerBI
spotultra_id: "232"
operation_id: GoalValues_(Preview)_Get
capability: scorecards-goals/goal-values/list
method: GET
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/goalValues
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 232 — GoalValues_(Preview)_Get

## Operation

GET `/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/goalValues` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation reads the goal value check-ins recorded for one specific goal, identified by `goalId`, on a scorecard identified by `scorecardId` within a Power BI group (workspace) identified by `groupId`. A goal value check-in is a dated snapshot of that goal's progress — its current value, target value, status, and trend as of a specific UTC day — so this call returns the full timeline of those snapshots for the goal, not the goal's own descriptive properties.

The caller can add `$expand=notes` to inline each check-in's attached notes directly into the response, avoiding a separate call per check-in to retrieve its notes.

## What it returns or changes

The response is an OData-wrapped `GoalValues` object whose `value` array holds one `GoalValue` entry per check-in. Each entry includes its `timestamp` (the UTC day it represents, with the time portion zeroed), `goalId`, `scorecardId`, `createdTime`, `lastModifiedTime`, `value` (current value), `target` (target value), `valueDisplayString`, `targetDisplayString`, `trend`, `forecast`, `status` (an integer from 0 "Not started" through 5 "Completed"), and, when expanded, `notes`. This is a read-only call — it changes no tenant state.

## Who can call it and at what scope

Results are scoped to a single goal on a single scorecard within a single group (workspace) — not the whole scorecard's goals, and not tenant-wide. The caller needs the delegated scope `Dataset.Read.All` or `Dataset.ReadWrite.All`.

## Limitations

This is a Preview operation, per its `(Preview)` designation in the operation ID. No pagination behavior or rate limit is stated in the spec or documentation for this operation.
