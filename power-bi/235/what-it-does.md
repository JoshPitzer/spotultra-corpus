---
plane: PowerBI
spotultra_id: "235"
operation_id: GoalValues_(Preview)_GetByID
capability: scorecards-goals/goal-values/get
method: GET
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/goalValues({timestamp})
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 235 — GoalValues_(Preview)_GetByID

## Operation

GET `/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/goalValues({timestamp})` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation reads one specific value check-in, identified by its UTC day `timestamp`, from the timeline of a goal identified by `goalId` on a scorecard identified by `scorecardId` within a Power BI group (workspace) identified by `groupId`. It returns exactly that single dated snapshot — no other check-in recorded for the goal is included in the response.

The `$expand` query parameter, which Microsoft lists as optional, inlines the notes attached to that specific check-in. Power BI returns the notes only when it is set, so this call always sends `$expand=notes`: the caller does not choose it, and every read of the check-in carries its notes.

## What it returns or changes

The response is a single `GoalValue` object for the requested date, including `timestamp`, `goalId`, `scorecardId`, `createdTime`, `lastModifiedTime`, `value`, `target`, `valueDisplayString`, `targetDisplayString`, `trend`, `forecast`, `status`, and `notes`, which `$expand=notes` always includes. This is a read-only call — it changes no tenant state.

## Who can call it and at what scope

The result is scoped to a single check-in on a single goal within a single scorecard and group (workspace) — not the goal's full timeline, and not tenant-wide. The caller needs the delegated scope `Dataset.Read.All` or `Dataset.ReadWrite.All`.

## Limitations

This is a Preview operation, per its `(Preview)` designation in the operation ID. No rate limit or additional restriction is stated in the spec or documentation for this operation.
