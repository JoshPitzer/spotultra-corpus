---
plane: Fabric
spotultra_id: "103"
operation_id: Workloads_CreateWorkloadAssignment
capability: workloads/workload-assignments/create
method: POST
path: /v1/admin/workloads/assignments
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 103 — Workloads_CreateWorkloadAssignment

## Use this when

- The tenant needs a workload turned on for one specific capacity.
- The tenant needs a workload turned on for one specific workspace.
- The tenant needs a workload enabled across the entire tenant, not limited to a single capacity or workspace.
- A new workload has just been made available and it needs to be attached to a capacity, workspace, or the whole tenant before anyone can use it.
- A workload's availability needs to be extended to an additional capacity or workspace beyond where it already runs.
- The tenant administrator is rolling out a workload to a target and needs a record of the resulting assignment (its ID and target name) confirmed back.
