---
plane: Fabric
spotultra_id: "101"
operation_id: Workloads_ListWorkloads
capability: workloads/workloads/list
method: GET
path: /v1/admin/workloads
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 101 — Workloads_ListWorkloads

## Commonly confused with

### Fabric 102 — Workloads_ListWorkloadAssignments

Lists the existing assignments of workloads to capacities, workspaces, and the tenant — one row per assignment record, each naming a specific capacity or workspace — rather than the catalog of workload types that exist in the tenant.

Choose Fabric 102 when: the need is to see exactly which capacities or workspaces a given workload is assigned to, or to filter assignments by workload ID or assignment type (Capacity, Workspace, Tenant).
Choose this operation when: the need is to see the tenant's catalog of workload types themselves, with only a summary count of how many capacities and workspaces each one reaches.
