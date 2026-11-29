---
plane: PowerBI
spotultra_id: "187"
operation_id: Datasets_GetTablesInGroup
capability: semantic-models/dataset-tables/get-tables
method: GET
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/tables
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 187 — Datasets_GetTablesInGroup

## Operation

GET `/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/tables` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation lists the tables in a push dataset located in a specific named workspace (group), identified by the `groupId` and `datasetId` path segments together. It behaves the same as the My Workspace list-tables call in terms of shape and content, but is scoped by an explicit workspace ID rather than the caller's own workspace, so it can be used against push datasets in shared or team workspaces the caller has access to. The same push-dataset-only restriction applies.

## What it returns or changes

Returns the same `Tables` object as the My Workspace equivalent: `@odata.context` and a `value` array of `Table` objects, each with `name`, `columns` (array of `Column`: `name`, `dataType`, `formatString`, `sortByColumn`, `dataCategory`, `isHidden`, `summarizeBy`), plus optional `rows`, `measures`, `isHidden`, `description`, `source`. This is a read; nothing changes.

## Who can call it and at what scope

Scoped to one push dataset inside the workspace named by `groupId` — not tenant-wide, not My Workspace. Unlike the My Workspace get-tables operation, neither the spec nor the Microsoft documentation states a required delegated scope for this specific operation; the Required Scope section on both is present but left empty.

## Limitations

Push datasets only, per the Push datasets limitations documentation. No rate limit or pagination behavior is stated.
