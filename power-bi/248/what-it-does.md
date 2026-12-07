---
plane: PowerBI
spotultra_id: "248"
operation_id: Imports_GetImports
capability: semantic-models/imports/list
method: GET
path: /v1.0/myorg/imports
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 248 — Imports_GetImports

## Operation

GET `/v1.0/myorg/imports` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation lists the import operations that have been submitted to the caller's own My Workspace. Each import represents a piece of content — a .pbix file, an Excel workbook, a JSON dataflow definition, or a Paginated Report — uploaded via the import API, along with its current processing status. It returns the set of such imports for the caller's personal workspace, not just those still in progress. Microsoft documents these fields as deprecated: `value[].reports[].users` in the response (documented as empty and to be removed; use power-bi/53 (`Reports_GetReportUsersAsAdmin`) or power-bi/61 (`WorkspaceInfo_PostWorkspaceInfo`) instead); `value[].reports[].subscriptions` in the response (documented as empty and to be removed; use power-bi/52 (`Reports_GetReportSubscriptionsAsAdmin`) instead); `value[].reports[].subscriptions[].users` in the response (to be removed in an upcoming release; use power-bi/52 (`Reports_GetReportSubscriptionsAsAdmin`) or power-bi/18 (`Dashboards_GetDashboardSubscriptionsAsAdmin`) instead); `value[].datasets[].users` in the response (documented as empty and to be removed; use power-bi/27 (`Datasets_GetDatasetUsersAsAdmin`) or power-bi/61 (`WorkspaceInfo_PostWorkspaceInfo`) instead).

## What it returns or changes

Returns an `Imports` object: `@odata.context` and a `value` array of `Import` objects, each with `id`, `name`, `importState` (`Publishing`, `Succeeded`, or `Failed`), `createdDateTime`, `updatedDateTime`, the resulting `reports` and `datasets`, and `error` details for a failed import. Read-only; no request parameters exist for this call.

## Who can call it and at what scope

Scoped to the imports belonging to the caller's own My Workspace — not tenant-wide, not a specific named group. Requires the `Dataset.ReadWrite.All` or `Dataset.Read.All` delegated scope. Unlike the group-scoped sibling, neither the spec nor the documentation for this operation states that it can be called by a service principal profile, and neither states the "Importing Power BI .pbix files from OneDrive isn't supported" limitation.

## Limitations

None stated in the spec or documentation beyond the required scope.
