---
plane: Fabric
spotultra_id: "13"
operation_id: CapacitySettings_UpdateSparkSettings_(beta)
capability: capacities/spark-settings/update
method: PATCH
path: /v1/capacities/{capacityId}/spark/settings?beta=true
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 13 — CapacitySettings_UpdateSparkSettings_(beta)

## 1. Letting workspace admins manage their own pools

A capacity admin decides individual workspace admins should be able to size their own Spark pools rather than relying only on capacity-level pools. Updating the capacity's Spark settings turns `workspaceCustomPoolsSupport` on for every workspace attached to that capacity.

## 2. Turning off starter pools to enforce custom compute

An organization wants every workspace on a capacity to use deliberately configured custom pools instead of the default starter pool. An admin updates `workspaceStarterPoolStatus` to disable starter pools capacity-wide.

## 3. Enabling job burst for a demanding workload

A team's Spark jobs occasionally need more VCores than their pool's steady-state allocation to finish on time. An admin updates the capacity's `jobBurstSupport` setting to Enabled so a single job can burst to the maximum available VCores when needed.
