---
plane: Fabric
spotultra_id: "147"
operation_id: Items_ListAppBackends
capability: apps/app-backends/list
method: GET
path: /v1/workspaces/{workspaceId}/appBackends
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 147 — Items_ListAppBackends

## 1. Auditing a workspace's AppBackend inventory

Before a workspace cleanup, an admin wants to see every AppBackend item defined in the workspace, along with each one's name and description, to spot unused or duplicate backends. Listing the workspace's AppBackends returns the full set in one pass.

## 2. Finding an AppBackend's ID to act on it

An admin knows an AppBackend by name but not by ID, and needs the ID to call a get, update, or delete operation against it. Listing the workspace's AppBackends surfaces every item's ID alongside its display name so the right one can be picked out.

## 3. Checking whether a workspace already has AppBackend items

Before creating a new AppBackend, a team wants to confirm the target workspace doesn't already have a conflicting display name. Listing the workspace's AppBackends shows what already exists, if anything.
