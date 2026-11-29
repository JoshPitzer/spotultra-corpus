---
plane: PowerBI
spotultra_id: "222"
operation_id: Goals_(Preview)_Get
capability: scorecards-goals/goals/list
method: GET
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 222 — Goals_(Preview)_Get

## Operation

GET `/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation returns the full list of goals defined on one scorecard inside one Power BI group (workspace). A scorecard is identified by `scorecardId` within the workspace identified by `groupId`; the call returns every goal record that belongs to that specific scorecard, not goals from any other scorecard or workspace.

Each returned goal carries its own identity and descriptive properties — its name, description, the scorecard it belongs to, when it was created and last modified, its start and completion dates, its position in a parent-child hierarchy of goals (`parentId`, `level`), and its rank among sibling goals. It also reports whether the goal has status rules defined, how many notes exist on it, and the caller's specific permission level on that goal.

The caller can narrow or enrich the response with two optional query parameters: `$select` limits the response to specific goal properties, and `$expand` inlines related data — the goal's value check-ins (`goalValues`) or its aggregated summary properties (`aggregations`) — directly into each goal object so a caller does not need to make a follow-up call per goal to get that detail.

## What it returns or changes

The response is an OData-wrapped `Goals` object whose `value` array holds one `Goal` entry per goal on the scorecard. Each `Goal` includes `id`, `name`, `scorecardId`, `createdTime`, `lastModifiedTime`, `startDate`, `completionDate`, `parentId`, `notesCount`, `valuesFormatString`, `datesFormatString`, `description`, `hasStatusRules`, `statusRules`, `permissions` (the caller's specific access right on that goal, from `None` up through `All`), `level`, and `rank`; when requested via `$expand`, entries also carry `goalValues` and/or `aggregations`. This is a read-only call — it changes no tenant state.

## Who can call it and at what scope

Results are scoped to a single scorecard within a single group (workspace) — not tenant-wide, and not across scorecards. The caller needs the delegated scope `Dataset.Read.All` or `Dataset.ReadWrite.All`.

## Limitations

This is a Preview operation, per its `(Preview)` designation in the operation ID. No pagination behavior or rate limit is stated in the spec or documentation for this operation.
