---
plane: Fabric
spotultra_id: "102"
operation_id: Workloads_ListWorkloadAssignments
capability: workloads/workload-assignments/list
method: GET
path: /v1/admin/workloads/assignments
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 102 — Workloads_ListWorkloadAssignments

## 1. Auditing where a workload is assigned before changing it

A Fabric administrator is about to deprecate a custom workload and needs to know exactly which capacities, workspaces, or tenant-wide scope currently have it assigned before removing or migrating anything. Filtering the assignment list by that workload's ID surfaces every existing assignment record, so nothing gets missed during the change.

## 2. Building a tenant-wide capacity assignment report

An administrator is compiling a governance report on which workloads are running on which capacities across the organization. Filtering the assignment list by `Type=Capacity` returns every capacity-level assignment record with its capacity ID and name, giving a complete picture for the report.

## 3. Confirming tenant-level workload availability

An administrator suspects a particular workload has been made available to the entire tenant rather than scoped to specific workspaces or capacities, and wants to confirm it. Filtering the assignment list by `Type=Tenant` and the workload's ID shows whether a tenant-scope assignment record exists for it.
