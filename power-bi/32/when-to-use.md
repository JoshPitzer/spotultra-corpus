---
plane: PowerBI
spotultra_id: "32"
operation_id: Dataflows_GetDataflowsInGroupAsAdmin
capability: tenant-inventory-audit/admin-group-contents/dataflows
method: GET
path: /v1.0/myorg/admin/groups/{groupId}/dataflows
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 32 — Dataflows_GetDataflowsInGroupAsAdmin

## Use this when

- As a tenant administrator, you need to see every dataflow that exists in a specific workspace, without being a member of that workspace.
- You are auditing a workspace's Power BI content and need the dataflow inventory as part of that audit.
- You need a dataflow's underlying model.json location for an administrative inspection or migration exercise.
- You want to identify who configured each dataflow in a workspace, using the `configuredBy` field returned by the tenant-admin view.
- You need dataflow names and descriptions from a workspace for a tenant-wide content catalog.
- You are narrowing down or paging through a workspace's dataflows using OData filtering, top, and skip parameters as part of a larger tenant-wide sweep.
