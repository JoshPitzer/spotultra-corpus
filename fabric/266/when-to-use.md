---
plane: Fabric
spotultra_id: "266"
operation_id: Staging_GetSparkCompute
capability: spark/staging-spark-compute/get
method: GET
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/staging/sparkcompute?beta=false
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 266 — Staging_GetSparkCompute

## Use this when

- You want to review the Spark compute changes staged for an environment before they're published.
- You need to confirm that a compute edit you staged (driver/executor sizing, instance pool, runtime version) was saved correctly, prior to publishing it.
- You're comparing the staged Spark compute configuration against what's currently published, to see what will change once published.
- You want to check the Spark properties currently staged for an environment before triggering a publish.
- You need to know which instance pool a staged (not-yet-published) configuration points to.
