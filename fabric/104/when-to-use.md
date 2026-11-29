---
plane: Fabric
spotultra_id: "104"
operation_id: Workloads_DeleteWorkloadAssignment
capability: workloads/workload-assignments/delete
method: DELETE
path: /v1/admin/workloads/assignments/{assignmentId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 104 — Workloads_DeleteWorkloadAssignment

## Use this when

- As a Fabric administrator, you need to remove a workload assignment that's no longer needed, whether it links the workload to a capacity, a workspace, or the entire tenant.
- You assigned a workload to the wrong capacity or workspace and need to undo that assignment.
- You're retiring a custom or partner Fabric workload and need to detach it from every capacity, workspace, or tenant-wide assignment it still holds.
- You want to revoke a workload's tenant-wide assignment so it's no longer available across the tenant.
- You're cleaning up stale or duplicate workload assignments you found while reviewing the tenant's assignments.
- You already have the assignment ID for a specific workload assignment and want that exact record deleted.
