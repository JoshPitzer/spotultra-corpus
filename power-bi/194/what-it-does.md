---
plane: PowerBI
spotultra_id: "194"
operation_id: Imports_GetImportsInGroup
capability: semantic-models/imports/list
method: GET
path: /v1.0/myorg/groups/{groupId}/imports
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 194 — Imports_GetImportsInGroup

## Operation

GET `/v1.0/myorg/groups/{groupId}/imports` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation lists the import operations that have been submitted for a specific named workspace (group), identified by the `groupId` path segment. Each import represents a piece of content — a .pbix file, an Excel workbook, a JSON dataflow definition, or a Paginated Report — that was uploaded into that workspace via the import API, along with its current processing status. This returns the set of such imports for that workspace, not just those still in progress. Microsoft documents these fields as deprecated: `value[].reports[].users` in the response (documented as empty and to be removed; use power-bi/53 (`Reports_GetReportUsersAsAdmin`) or power-bi/61 (`WorkspaceInfo_PostWorkspaceInfo`) instead); `value[].reports[].subscriptions` in the response (documented as empty and to be removed; use power-bi/52 (`Reports_GetReportSubscriptionsAsAdmin`) instead); `value[].reports[].subscriptions[].users` in the response (to be removed in an upcoming release; use power-bi/52 (`Reports_GetReportSubscriptionsAsAdmin`) or power-bi/18 (`Dashboards_GetDashboardSubscriptionsAsAdmin`) instead); `value[].datasets[].users` in the response (documented as empty and to be removed; use power-bi/27 (`Datasets_GetDatasetUsersAsAdmin`) or power-bi/61 (`WorkspaceInfo_PostWorkspaceInfo`) instead).

## What it returns or changes

Returns an `Imports` object: `@odata.context` and a `value` array of `Import` objects. Each `Import` carries an `id`, `name`, `importState` (`Publishing`, `Succeeded`, or `Failed`), `createdDateTime` and `updatedDateTime`, the `reports` and `datasets` that resulted from a successful import, and `error` details for a failed one. This is a read; nothing changes. No optional parameters exist beyond the required `groupId`.

## Who can call it and at what scope

Scoped to the imports belonging to the single workspace identified by `groupId` — not tenant-wide, not the caller's My Workspace. Per the documentation, it can be called by a user or by a service principal profile (see Service principal profiles in Power BI Embedded). Requires the `Dataset.ReadWrite.All` or `Dataset.Read.All` delegated scope.

## Limitations

Importing Power BI .pbix files from OneDrive isn't supported — a limitation on the imports this list can reflect, not on the listing call itself. No rate limit or pagination behavior is stated.
