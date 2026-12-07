---
plane: PowerBI
spotultra_id: "32"
operation_id: Dataflows_GetDataflowsInGroupAsAdmin
capability: tenant-inventory-audit/admin-group-contents/dataflows
method: GET
path: /v1.0/myorg/admin/groups/{groupId}/dataflows
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 32 — Dataflows_GetDataflowsInGroupAsAdmin

## Operation

GET `/v1.0/myorg/admin/groups/{groupId}/dataflows` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation returns the list of dataflows configured inside one specific workspace, identified by its workspace (group) ID. It is a Power BI admin API: it is called by a tenant-level administrator (or a service principal acting in that capacity) to inspect a workspace's dataflows without needing to be a member of that workspace. Microsoft documents these fields as deprecated: `value[].users` in the response (documented as empty and to be removed; use power-bi/24 (`Dataflows_GetDataflowUsersAsAdmin`) or power-bi/61 (`WorkspaceInfo_PostWorkspaceInfo`) instead).

The call accepts the target workspace ID as a required path parameter, plus optional OData query parameters — `$filter`, `$top`, and `$skip` — to narrow the returned set, limit the number of results, or page through them.

Each dataflow entry in the response carries identifying and descriptive metadata: the dataflow's object ID, name, description, a URL to its underlying model.json definition file, and the account that configured it.

## What it returns or changes

The response is an OData-wrapped collection (`Dataflows`) whose `value` array holds one `Dataflow` entry per dataflow in the workspace. Each entry can include `objectId`, `name`, `description`, `modelUrl`, and `configuredBy`. The `$filter` parameter narrows results by an OData condition, `$top` caps the number of dataflows returned, and `$skip` skips a number of results for paging. This is a read-only call: it changes no tenant state.

## Who can call it and at what scope

This is a PowerBI tenant-admin operation, called under `/admin/`. Results are scoped to the single workspace named by `groupId`, but the caller's authority to read that workspace is tenant-wide: the caller must be a Fabric administrator, or authenticate as a service principal, rather than needing membership or a role in the workspace itself. Delegated permissions are supported. A delegated admin access token must carry the `Tenant.Read.All` or `Tenant.ReadWrite.All` scope; a service principal must not carry any admin-consent-required Power BI permission in the Azure portal.

## Limitations

Maximum 200 requests per hour.
