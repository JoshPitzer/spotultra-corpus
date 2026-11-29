---
plane: PowerBI
spotultra_id: "223"
operation_id: Goals_(Preview)_Post
capability: scorecards-goals/goals/add
method: POST
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 223 — Goals_(Preview)_Post

## Operation

POST `/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation adds a new goal to a specific scorecard inside a specific Power BI group (workspace). The caller supplies the new goal's properties in the request body, and the service creates a goal record attached to the scorecard identified by `scorecardId` within the workspace identified by `groupId`.

The only required property is the goal's `name`. Everything else is optional at creation time: a `startDate` and `completionDate` (both UTC timestamps with the time portion zeroed), a `parentId` to place the new goal underneath an existing goal in the scorecard's parent-child hierarchy, and custom format strings (`valuesFormatString`, `datesFormatString`) that control how the goal's values and dates are displayed.

Once created, the goal exists as its own addressable resource on the scorecard — it can subsequently be read, updated, given value check-ins, or deleted using its own goal ID.

## What it returns or changes

On success, this call creates a new goal record on the specified scorecard and returns that newly created `Goal` object, including its server-assigned `id`, its `scorecardId`, and its `createdTime`/`lastModifiedTime` timestamps alongside the properties supplied in the request. Supplying `parentId` changes the tenant state by nesting the new goal under an existing goal rather than placing it at the top level.

## Who can call it and at what scope

The effect is scoped to a single scorecard within a single group (workspace) — the new goal is added only to that scorecard, not tenant-wide. The caller needs the delegated scope `Dataset.ReadWrite.All`.

## Limitations

This is a Preview operation, per its `(Preview)` designation in the operation ID. No rate limit or additional restriction is stated in the spec or documentation for this operation.
