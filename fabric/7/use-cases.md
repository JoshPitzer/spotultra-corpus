---
plane: Fabric
spotultra_id: "7"
operation_id: CustomPools_DeleteCapacityCustomPool_(beta)
capability: capacities/custom-pools/delete
method: DELETE
path: /v1/capacities/{capacityId}/spark/pools/{poolId}?beta=true
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 7 — CustomPools_DeleteCapacityCustomPool_(beta)

## 1. Retiring an oversized pool

A capacity admin created a custom Spark pool with node sizes that turned out to be far larger than any workload needs. Rather than resizing it, the admin decides to remove it entirely and let workspaces fall back to a differently sized pool. Deleting the pool by its ID takes it out of the capacity's Spark configuration for good.

## 2. Cleaning up after a capacity reorganization

A team consolidates several capacities into one and finds that the old capacities had custom pools nobody references anymore. As part of the cleanup, an admin walks through the leftover pool IDs and deletes each one so the capacity's pool list reflects only what is actually in use.

## 3. Removing a pool created by mistake

An admin accidentally created a custom pool with the wrong node family while testing configuration options. Since the pool was never assigned to any job, the admin deletes it immediately rather than leaving a stray, unused pool behind.
