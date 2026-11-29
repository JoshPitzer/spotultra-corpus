---
plane: Fabric
spotultra_id: "266"
operation_id: Staging_GetSparkCompute
capability: spark/staging-spark-compute/get
method: GET
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/staging/sparkcompute?beta=false
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 266 — Staging_GetSparkCompute

## Commonly confused with

### Fabric 267 — Staging_UpdateSparkCompute

This sibling changes the staged Spark compute configuration rather than reading it.

Choose Fabric 267 when: a driver/executor size, instance pool, runtime version, or Spark property needs to be changed in the staging area.
Choose this operation when: the goal is only to see the staged configuration, without changing it.

### Fabric 268 — Staging_Get_Spark_Compute_(beta)

This sibling is the beta variant of reading the staged Spark compute settings, invoked with `?beta=true`, returning `sparkProperties` as a plain object rather than an array and `driverMemory`/`executorMemory` as free-form strings, and is scheduled for deprecation on March 31, 2027.

Choose Fabric 268 when: an integration still calling the deprecated beta contract needs the preview response shape.
Choose this operation when: the stable, non-deprecated release contract for reading staged Spark compute is wanted.

### Fabric 269 — Staging_Update_Spark_Compute_(beta)

This sibling is the beta variant of updating the staged Spark compute settings — a write operation, not a read — and is scheduled for deprecation on March 31, 2027.

Choose Fabric 269 when: an integration still calling the deprecated beta contract needs to update staged compute settings.
Choose this operation when: the goal is only to read the staged Spark compute configuration, not change it.
