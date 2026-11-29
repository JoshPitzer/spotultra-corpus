---
plane: Fabric
spotultra_id: "252"
operation_id: Published_GetSparkCompute
capability: spark/published/get-spark-compute
method: GET
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/sparkcompute?beta=false
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 252 — Published_GetSparkCompute

## Use this when

- You want to see the driver and executor core/memory sizing currently in effect for a Spark environment.
- You need to confirm which instance pool an environment's published Spark compute is using.
- You're checking whether dynamic executor allocation is enabled for an environment before running a large job.
- You want to read the Spark properties currently applied to an environment's published compute configuration.
- You need to know an environment's currently published Fabric runtime version.
- You're comparing the Spark compute settings of two environments to understand a performance difference between them.
