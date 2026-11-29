---
plane: Fabric
spotultra_id: "101"
operation_id: Workloads_ListWorkloads
capability: workloads/workloads/list
method: GET
path: /v1/admin/workloads
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 101 — Workloads_ListWorkloads

## 1. Taking inventory of tenant workloads

A Fabric administrator wants a complete picture of which workload types — first-party and partner-published — are currently part of the tenant. Listing all workloads gives the administrator the full catalog, including publisher and assignability, without having to check assignments one at a time.

## 2. Finding unassigned workloads to clean up

An administrator suspects some published workloads were never rolled out and are sitting unused. Filtering the list by `assignmentStatus=Unassigned` surfaces exactly those workloads with no tenant, capacity, or workspace assignment, so the administrator can decide whether to assign them or leave them dormant.

## 3. Confirming tenant-wide rollout before a change

Before making a governance decision about a workload, an administrator needs to confirm whether it is already assigned at the tenant scope (available to the whole organization) versus only to specific capacities or workspaces. Listing workloads with their `isAssignedToTenant` flag and assignment counts gives that confirmation directly.
