---
plane: Fabric
spotultra_id: "49"
operation_id: Domains_AssignDomainWorkspacesByCapacities
capability: domains/domain-workspaces/assign-by-capacities
method: POST
path: /v1/admin/domains/{domainId}/assignWorkspacesByCapacities
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 49 — Domains_AssignDomainWorkspacesByCapacities

## 1. Aligning a regional capacity with its governance domain

A regional team's Fabric capacity hosts dozens of workspaces created and removed on an ongoing basis. Rather than tracking each workspace individually, an administrator assigns the capacity itself to the "Regional Operations" domain, so any workspace currently on that capacity comes under the domain in one call.

## 2. Consolidating a dedicated capacity's workloads under one domain

A capacity was purchased specifically for a business unit, and every workspace on it should be governed together. An administrator names that capacity's ID in a single request and every workspace it currently hosts is assigned to the unit's domain.

## 3. Standardizing domain coverage across multiple capacities

An organization has several capacities that map cleanly to a single compliance domain. An administrator submits all of those capacity IDs together, assigning every workspace across all of them to the domain in one operation, rather than tracking and listing each workspace by ID.
