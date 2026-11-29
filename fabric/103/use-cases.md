---
plane: Fabric
spotultra_id: "103"
operation_id: Workloads_CreateWorkloadAssignment
capability: workloads/workload-assignments/create
method: POST
path: /v1/admin/workloads/assignments
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 103 — Workloads_CreateWorkloadAssignment

## 1. Enabling a workload on a capacity

A Fabric administrator has provisioned a new capacity and wants a particular workload made available on it. By submitting a capacity assignment request with the workload's ID and the capacity's ID, the administrator creates the binding that makes the workload active on that capacity, and the response confirms the new assignment's ID and capacity name.

## 2. Turning on a workload for a single workspace

A Fabric administrator wants a workload available only within one workspace rather than across an entire capacity or the whole tenant. Submitting a workspace assignment request with the workload's ID and the workspace's ID creates that narrower binding, and the response returns the assignment ID along with the workspace's name.

## 3. Rolling a workload out tenant-wide

A Fabric administrator has decided a workload should be available to the entire organization rather than restricted to specific capacities or workspaces. Submitting a tenant assignment request with just the workload's ID creates a tenant-scoped assignment, and the response confirms the new assignment's ID and type.
