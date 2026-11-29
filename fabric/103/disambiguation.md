---
plane: Fabric
spotultra_id: "103"
operation_id: Workloads_CreateWorkloadAssignment
capability: workloads/workload-assignments/create
method: POST
path: /v1/admin/workloads/assignments
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 103 — Workloads_CreateWorkloadAssignment

## Commonly confused with

### Fabric 102 — Workloads_ListWorkloadAssignments

Reads the existing workload assignments in the tenant rather than creating a new one.

Choose Fabric 102 when: you need to see which workloads are already assigned to which capacities, workspaces, or the tenant, optionally filtered by assignment type or workload ID.
Choose this operation when: you need to create a new binding of a workload to a capacity, workspace, or the tenant.

### Fabric 104 — Workloads_DeleteWorkloadAssignment

Removes an existing workload assignment rather than creating a new one.

Choose Fabric 104 when: a workload assignment already exists and needs to be revoked so the workload no longer applies to that capacity, workspace, or tenant.
Choose this operation when: no assignment yet exists for the workload and target you have in mind, and one needs to be established.
