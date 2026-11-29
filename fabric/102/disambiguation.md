---
plane: Fabric
spotultra_id: "102"
operation_id: Workloads_ListWorkloadAssignments
capability: workloads/workload-assignments/list
method: GET
path: /v1/admin/workloads/assignments
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 102 — Workloads_ListWorkloadAssignments

## Commonly confused with

### Fabric 101 — Workloads_ListWorkloads

This operation returns the catalog of workload types known to the tenant — one entry per workload, each with its name, publisher, and aggregate assignment-status counts (how many capacities and workspaces it is assigned to, and whether it is assigned to the tenant) — optionally filtered to only assigned or only unassigned workloads; it does not return the individual assignment records themselves.

Choose Fabric 101 when: the goal is to see which workload types exist in the tenant and whether each one is assigned anywhere at all, without needing the specific capacities, workspaces, or assignment IDs behind that.
Choose this operation when: the goal is the actual list of assignment records — which specific capacity, workspace, or tenant scope a workload is assigned to, one row per assignment.

### Fabric 103 — Workloads_CreateWorkloadAssignment

This operation creates a new workload assignment, adding a workload to a capacity, workspace, or the tenant, rather than reading the assignments that already exist.

Choose Fabric 103 when: the goal is to assign a workload to a new capacity, workspace, or the tenant.
Choose this operation when: the goal is to see the assignments that already exist, not to create one.

### Fabric 104 — Workloads_DeleteWorkloadAssignment

This operation removes an existing workload assignment, rather than reading the assignments that already exist.

Choose Fabric 104 when: the goal is to remove a workload's assignment to a capacity, workspace, or the tenant.
Choose this operation when: the goal is to see the assignments that already exist, not to remove one.
