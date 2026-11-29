---
plane: Fabric
spotultra_id: "267"
operation_id: Staging_UpdateSparkCompute
capability: spark/staging-spark-compute/update
method: PATCH
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/staging/sparkcompute?beta=false
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 267 — Staging_UpdateSparkCompute

## Commonly confused with

### Fabric 266 — Staging_GetSparkCompute

This sibling reads the staged Spark compute configuration rather than changing it.

Choose Fabric 266 when: the goal is only to see the staged configuration, without changing it.
Choose this operation when: a driver/executor size, instance pool, runtime version, or Spark property needs to be changed in the staging area.

### Fabric 268 — Staging_Get_Spark_Compute_(beta)

This sibling reads the staged Spark compute settings using the beta contract — a read operation, not a write — and is scheduled for deprecation on March 31, 2027.

Choose Fabric 268 when: the goal is only to read staged compute settings via the beta contract.
Choose this operation when: staged compute settings need to be changed, using the stable release contract.

### Fabric 269 — Staging_Update_Spark_Compute_(beta)

This sibling is the beta variant of updating staged Spark compute settings, invoked with `?beta=true`, accepting `sparkProperties` as a plain object rather than an array and free-form memory strings, and is scheduled for deprecation on March 31, 2027.

Choose Fabric 269 when: an integration still calling the deprecated beta update contract needs to change staged compute settings.
Choose this operation when: the stable, non-deprecated release contract for updating staged Spark compute is wanted.
