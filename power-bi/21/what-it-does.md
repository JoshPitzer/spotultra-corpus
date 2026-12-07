---
plane: PowerBI
spotultra_id: "21"
operation_id: Dataflows_GetDataflowsAsAdmin
capability: tenant-inventory-audit/admin-dataflows/list
method: GET
path: /v1.0/myorg/admin/dataflows
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 21 — Dataflows_GetDataflowsAsAdmin

## Operation

GET `/v1.0/myorg/admin/dataflows` — PowerBI plane, `api.powerbi.com`.

## What it does

This is a tenant-admin operation under `/admin/` that returns a list of dataflows for the whole organization, not only the dataflows the caller personally owns or has been granted access to. It works across every workspace in the tenant in a single call. Microsoft documents these fields as deprecated: `value[].users` in the response (documented as empty and to be removed; use power-bi/24 (`Dataflows_GetDataflowUsersAsAdmin`) or power-bi/61 (`WorkspaceInfo_PostWorkspaceInfo`) instead).

The caller can narrow or page through the result with optional query parameters: `$filter` restricts the list to a subset using an OData filter condition, `$top` returns only the first n results, and `$skip` skips the first n results.

## What it returns or changes

This is a read-only call; it changes no tenant state. The response is an OData-wrapped array (`AdminDataflows`) of `AdminDataflow` entries. Each entry reports the dataflow `objectId`, `name`, `description`, `modelUrl` (a URL to the dataflow's definition file, model.json), `configuredBy` (the dataflow owner), and `workspaceId`.

## Who can call it and at what scope

This is a tenant-admin operation: the results span every dataflow in every workspace across the tenant, not just dataflows the caller has access to. The caller must be a Fabric administrator or authenticate using a service principal; delegated permissions are supported. When authenticating with a standard delegated admin access token, the caller needs the delegated scope Tenant.Read.All or Tenant.ReadWrite.All; that scope must not be present when authenticating via a service principal, and any service principal used must not have admin-consent-required Power BI permissions configured in the Azure portal.

## Limitations

Maximum 200 requests per hour.
