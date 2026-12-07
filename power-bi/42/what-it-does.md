---
plane: PowerBI
spotultra_id: "42"
operation_id: Imports_GetImportsAsAdmin
capability: tenant-inventory-audit/tenant-audit-reads/list-imports
method: GET
path: /v1.0/myorg/admin/imports
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 42 — Imports_GetImportsAsAdmin

## Operation

GET `/v1.0/myorg/admin/imports` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation returns the list of import operations that have occurred across the organization's Power BI tenant — the record of files and datasets that were uploaded and published, not the datasets or reports themselves. Each import entry shows whether it succeeded, failed, or is still publishing, along with the datasets and reports that resulted from it. Microsoft documents these fields as deprecated: `value[].reports[].users` in the response (documented as empty and to be removed; use power-bi/53 (`Reports_GetReportUsersAsAdmin`) or power-bi/61 (`WorkspaceInfo_PostWorkspaceInfo`) instead); `value[].reports[].subscriptions` in the response (documented as empty and to be removed; use power-bi/52 (`Reports_GetReportSubscriptionsAsAdmin`) instead); `value[].reports[].subscriptions[].users` in the response (to be removed in an upcoming release; use power-bi/52 (`Reports_GetReportSubscriptionsAsAdmin`) or power-bi/18 (`Dashboards_GetDashboardSubscriptionsAsAdmin`) instead); `value[].datasets[].users` in the response (documented as empty and to be removed; use power-bi/27 (`Datasets_GetDatasetUsersAsAdmin`) or power-bi/61 (`WorkspaceInfo_PostWorkspaceInfo`) instead).

The caller can shape the returned list with standard OData-style query parameters: `$expand` to inline related entities, `$filter` to return only a subset of imports matching a condition, and `$top`/`$skip` to page through results by requesting a specific number and skipping a specific number of entries.

When an import failed, the entry's `error` field carries the failure code and details, letting an admin see why a particular publish or upload did not complete successfully.

## What it returns or changes

The response is an `Imports` OData wrapper containing `value`, an array of `Import` objects. Each `Import` carries `id`, `name`, `importState` (`Publishing`, `Succeeded`, or `Failed`), `createdDateTime`, `updatedDateTime`, the `reports` and `datasets` produced by the import, and an `error` object when the import failed. The optional parameters `$expand`, `$filter`, `$top`, and `$skip` control which related entities are inlined, which imports are returned, and how the result set is paged.

## Who can call it and at what scope

This is a tenant-admin operation under `/admin/`: it lists import operations for the whole organization, not only the caller's own imports. The caller must be a Fabric administrator, or authenticate using a service principal; delegated permissions are supported. The required scope is Tenant.Read.All or Tenant.ReadWrite.All, relevant only when authenticating via a standard delegated admin access token — it must not be present when authenticating via a service principal. When authenticating as a service principal, the app must not have any admin-consent-required Power BI permissions configured on it in the Azure portal.

## Limitations

Maximum 200 requests per hour. No other limitations are stated.
