---
plane: PowerBI
spotultra_id: "216"
operation_id: Scorecards_(Preview)_Get
capability: scorecards-goals/scorecards/list
method: GET
path: /v1.0/myorg/groups/{groupId}/scorecards
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 216 — Scorecards_(Preview)_Get

## Operation

GET `/v1.0/myorg/groups/{groupId}/scorecards` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation returns the full list of scorecards that exist in a specific Power BI workspace (group). A scorecard is a Power BI object that tracks a set of goals against their values, targets, and status over time; this call lists the scorecard containers themselves rather than any single scorecard's contents in depth.

Each entry in the returned list carries the scorecard's identifying and descriptive properties: its id, name, creation and last-modified timestamps, provisioning status, the workspace and dataset it belongs to, the internal report id associated with it, the caller's permission level on it, and its column display settings.

The caller can narrow the result set with the optional `$top` query parameter, which returns only the first n scorecards, but there is no filtering by name or other property described for this operation.

## What it returns or changes

The response is an OData-wrapped collection (`Scorecards`) with `@odata.context`, `@odata.count`, an optional `@odata.nextLink` for paging to further results, and `value` — an array of `Scorecard` objects. Each `Scorecard` includes `id`, `name`, `createdTime`, `lastModifiedTime`, `provisioningStatus` (Initialized, Completed, Failed, Deprovisioning, or Deleted), `groupId`, `datasetId`, `reportId`, `description`, `permissions` (None, Read, Write, or ReadWrite), and `columnSettings`. This is a read-only call: it changes no tenant state and takes no request body.

## Who can call it and at what scope

Results are scoped to a single named workspace (group) identified by `groupId` in the path — not to the caller's personal "My Workspace" and not tenant-wide. The caller needs the delegated scope Dataset.Read.All or Dataset.ReadWrite.All.

## Limitations

The `$top` parameter limits how many scorecards are returned in one response; a further page, if any, is reached via `@odata.nextLink`. No rate limit is stated for this operation. This is a Preview operation, as indicated by "(Preview)" in its name.
