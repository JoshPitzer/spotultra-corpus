---
plane: Fabric
spotultra_id: "1"
operation_id: Capacities_ListCapacities
capability: capacities/capacities/list
method: GET
path: /v1/capacities
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 1 — Capacities_ListCapacities

## 1. Populating a capacity picker

A person building an internal tool wants a dropdown so a user can pick which Fabric capacity to assign a new workspace to. Calling this operation returns exactly the capacities that user can access, with display name, SKU, and state, giving the tool everything needed to render the picker without hard-coding capacity IDs.

## 2. Checking capacity health before deployment

A platform engineer is about to deploy new workspaces and wants to confirm which of their capacities are currently Active rather than Suspended or Provisioning. Listing capacities returns the state field for each one, letting the engineer filter to healthy capacities before proceeding.

## 3. Auditing personal capacity access

A contributor wants to know exactly which capacities they can currently reach, whether as an admin or a contributor, without asking a tenant administrator. This operation returns that caller-scoped list directly, including each capacity's region and SKU for a quick self-audit.
