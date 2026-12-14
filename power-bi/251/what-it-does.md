---
plane: PowerBI
spotultra_id: "251"
operation_id: Imports_GetImport
capability: semantic-models/imports/get
method: GET
path: /v1.0/myorg/imports/{importId}
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 251 — Imports_GetImport

## Operation

GET `/v1.0/myorg/imports/{importId}` — PowerBI plane, `api.powerbi.com`.

## What it does

Returns one import and its current state by import ID. The request does not take a workspace ID. Although the published route description refers to My Workspace, independent live verification also accepted a resource whose ownership was verified in an accessible named workspace. This observed support depends on the caller having the necessary access; it does not establish access to arbitrary workspaces.

Microsoft documents these fields as deprecated: `reports[].users` in the response (documented as empty and to be removed; use power-bi/53 (`Reports_GetReportUsersAsAdmin`) or power-bi/61 (`WorkspaceInfo_PostWorkspaceInfo`) instead); `reports[].subscriptions` in the response (documented as empty and to be removed; use power-bi/52 (`Reports_GetReportSubscriptionsAsAdmin`) instead); `reports[].subscriptions[].users` in the response (to be removed in an upcoming release; use power-bi/52 (`Reports_GetReportSubscriptionsAsAdmin`) or power-bi/18 (`Dashboards_GetDashboardSubscriptionsAsAdmin`) instead); `datasets[].users` in the response (documented as empty and to be removed; use power-bi/27 (`Datasets_GetDatasetUsersAsAdmin`) or power-bi/61 (`WorkspaceInfo_PostWorkspaceInfo`) instead).

## What it returns or changes

Returns a single `Import` object: `id`, `name`, `importState` (`Publishing`, `Succeeded`, or `Failed`), `createdDateTime`, `updatedDateTime`, the resulting `reports` and `datasets`, and `error` details when the import failed. The documentation's examples show a completed import with populated `datasets`/`reports`, a failed import with an error code such as `DMTS_PowerBIDataMovementUserDatasourceExceededLimit`, and an in-progress import with `importState` of `Publishing` and empty `datasets`/`reports`. Read-only.

## Who can call it and at what scope

Targets the resource identified in the request. The observed individual route accepted an accessible named-workspace resource as well as its documented personal-workspace use. Requires the delegated permissions documented for this operation: `Dataset.ReadWrite.All` or `Dataset.Read.All`. Use PowerBI 197 to address the resource within an explicit named workspace. No broader access entitlement follows from omitting the workspace ID.

## Limitations

None stated beyond the required scope.
