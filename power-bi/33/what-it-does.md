---
plane: PowerBI
spotultra_id: "33"
operation_id: Dataflows_GetUpstreamDataflowsInGroupAsAdmin
capability: tenant-inventory-audit/admin-group-contents/upstream-dataflows
method: GET
path: /v1.0/myorg/admin/groups/{groupId}/dataflows/{dataflowId}/upstreamDataflows
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 33 — Dataflows_GetUpstreamDataflowsInGroupAsAdmin

## Operation

GET `/v1.0/myorg/admin/groups/{groupId}/dataflows/{dataflowId}/upstreamDataflows` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation returns the upstream dataflows that one specific dataflow depends on, within one specific workspace. It is a Power BI admin API: it is called by a tenant-level administrator (or a service principal acting in that capacity) to trace a dataflow's data lineage without needing to be a member of the workspace that holds it.

The call requires both the workspace (group) ID and the dataflow ID as path parameters, identifying the exact dataflow whose upstream dependencies are being traced.

Each entry returned identifies an upstream dataflow by its target dataflow ID and the workspace (group) ID that dataflow lives in, letting the caller reconstruct the dependency chain feeding the named dataflow.

## What it returns or changes

The response is an OData-wrapped collection (`DependentDataflows`) whose `value` array holds one `DependentDataflow` entry per upstream dependency. Each entry carries `targetDataflowId` and `groupId`, identifying an upstream dataflow and the workspace it belongs to. This is a read-only call: it changes no tenant state.

## Who can call it and at what scope

This is a PowerBI tenant-admin operation, called under `/admin/`. Results are scoped to the single dataflow named by `dataflowId` within the workspace named by `groupId`, but the caller's authority to read that lineage is tenant-wide: the caller must be a Fabric administrator, or authenticate as a service principal, rather than needing membership or a role in the workspace itself. Delegated permissions are supported. A delegated admin access token must carry the `Tenant.Read.All` or `Tenant.ReadWrite.All` scope; a service principal must not carry any admin-consent-required Power BI permission in the Azure portal.

## Limitations

Maximum 200 requests per hour.
