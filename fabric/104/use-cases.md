---
plane: Fabric
spotultra_id: "104"
operation_id: Workloads_DeleteWorkloadAssignment
capability: workloads/workload-assignments/delete
method: DELETE
path: /v1/admin/workloads/assignments/{assignmentId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 104 — Workloads_DeleteWorkloadAssignment

## 1. Retiring a decommissioned workload

A Fabric administrator is retiring a legacy custom workload across the tenant. After checking which capacities, workspaces, and any tenant-wide assignment still reference it, the administrator calls this operation once per assignment ID to remove each one, so the workload is fully detached before it's decommissioned.

## 2. Reversing a mistaken capacity assignment

An administrator notices a Fabric workload was assigned to the wrong capacity. Rather than leaving the erroneous assignment in place, they use its assignment ID to delete it immediately, undoing the mistake without touching the workload's other assignments.

## 3. Cleaning up during a tenant workload audit

While auditing the tenant's workload assignments, a Fabric administrator finds a workspace-level assignment for a workload that workspace no longer uses. They delete that specific assignment so the workspace's workload footprint stays accurate.
