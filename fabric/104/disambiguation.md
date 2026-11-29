---
plane: Fabric
spotultra_id: "104"
operation_id: Workloads_DeleteWorkloadAssignment
capability: workloads/workload-assignments/delete
method: DELETE
path: /v1/admin/workloads/assignments/{assignmentId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 104 — Workloads_DeleteWorkloadAssignment

## Commonly confused with

### Fabric 102 — Workloads_ListWorkloadAssignments

Reads the existing workload assignments rather than removing one.

Choose Fabric 102 when: you want to see which workloads are currently assigned to which capacities, workspaces, or the tenant, optionally filtered by workload ID or assignment type.
Choose this operation when: you already know the assignment you want gone and need it deleted.

### Fabric 103 — Workloads_CreateWorkloadAssignment

Creates a new workload assignment rather than removing an existing one.

Choose Fabric 103 when: you want to assign a workload to a capacity, a workspace, or the entire tenant for the first time.
Choose this operation when: you want to remove an assignment that already exists.
