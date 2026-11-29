---
plane: PowerBI
spotultra_id: "225"
operation_id: Goals_(Preview)_GetByID
capability: scorecards-goals/goals/get
method: GET
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 225 — Goals_(Preview)_GetByID

## Operation

GET `/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation returns one specific goal, identified by `goalId`, from a scorecard identified by `scorecardId` within a Power BI group (workspace) identified by `groupId`. It targets exactly that single goal record — no other goal on the scorecard is included in the response.

An optional `expand` query parameter is available on this call. This operation's own spec documents it only as a bare `expand` string parameter with a generic placeholder description, not as the `$expand` parameter documented on the scorecard-wide list operation — no further semantics (such as inlining `goalValues` or `aggregations`) are documented for it here.

## What it returns or changes

The response is a single `Goal` object with the goal's `id`, `name`, `scorecardId`, `createdTime`, `lastModifiedTime`, `startDate`, `completionDate`, `parentId`, `notesCount`, `valuesFormatString`, `datesFormatString`, `description`, `hasStatusRules`, `statusRules`, `permissions`, `level`, and `rank`. This is a read-only call — it changes no tenant state.

## Who can call it and at what scope

The result is scoped to a single goal on a single scorecard within a single group (workspace) — not the whole scorecard's goal list, and not tenant-wide. The caller needs the delegated scope `Dataset.Read.All` or `Dataset.ReadWrite.All`.

## Limitations

This is a Preview operation, per its `(Preview)` designation in the operation ID. No rate limit or additional restriction is stated in the spec or documentation for this operation.
