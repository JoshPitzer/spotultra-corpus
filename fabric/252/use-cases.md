---
plane: Fabric
spotultra_id: "252"
operation_id: Published_GetSparkCompute
capability: spark/published/get-spark-compute
method: GET
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/sparkcompute?beta=false
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 252 — Published_GetSparkCompute

## 1. Verifying compute sizing before running a heavy job

Before kicking off a resource-intensive notebook run, a data engineer wants to confirm how many driver and executor cores the target environment is currently configured with. Reading the published Spark compute settings gives them that sizing directly.

## 2. Checking which instance pool an environment uses

A workspace owner is troubleshooting inconsistent job performance and wants to confirm which compute pool a given environment's published configuration points to. This operation returns the `instancePool` currently in effect.

## 3. Comparing Spark compute across environments

An administrator suspects that two environments performing differently are configured with different Spark settings. Reading the published Spark compute for each environment surfaces their driver/executor sizing, dynamic allocation, and Spark properties for comparison.
