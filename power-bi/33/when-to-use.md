---
plane: PowerBI
spotultra_id: "33"
operation_id: Dataflows_GetUpstreamDataflowsInGroupAsAdmin
capability: tenant-inventory-audit/admin-group-contents/upstream-dataflows
method: GET
path: /v1.0/myorg/admin/groups/{groupId}/dataflows/{dataflowId}/upstreamDataflows
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 33 — Dataflows_GetUpstreamDataflowsInGroupAsAdmin

## Use this when

- As a tenant administrator, you need to trace which dataflows a specific dataflow in a workspace depends on, without being a member of that workspace.
- You are investigating a data quality or refresh issue and need to understand the upstream dataflow chain feeding a particular dataflow.
- You are performing an impact analysis before changing or removing a dataflow, and need to see what feeds into it first.
- You need to document a dataflow's data lineage across workspaces as part of a tenant-wide audit.
- You need the workspace ID and dataflow ID of each upstream dependency for a specific dataflow, sourced directly from the tenant-admin view.
