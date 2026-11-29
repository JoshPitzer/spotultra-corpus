---
plane: Fabric
spotultra_id: "268"
operation_id: Staging_Get_Spark_Compute_(beta)
capability: spark/staging-spark-compute/get
method: GET
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/staging/sparkcompute?beta=true
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 268 — Staging_Get_Spark_Compute_(beta)

## Commonly confused with

### Fabric 266 — Staging_GetSparkCompute

This sibling is the stable, release version of reading staged Spark compute, invoked with `?beta=false`, returning `sparkProperties` as a list rather than this operation's plain object, and carries no deprecation notice.

Choose Fabric 266 when: the stable, non-deprecated release contract is wanted, or a new integration is being built.
Choose this operation when: an existing integration still depends on the beta `EnvironmentSparkComputePreview` response shape.

### Fabric 267 — Staging_UpdateSparkCompute

This sibling changes the staged Spark compute configuration using the stable contract, rather than reading it.

Choose Fabric 267 when: a driver/executor size, instance pool, runtime version, or Spark property needs to be changed in the staging area.
Choose this operation when: the goal is only to read the staged configuration via the beta contract, without changing it.

### Fabric 269 — Staging_Update_Spark_Compute_(beta)

This sibling is the beta variant of updating staged Spark compute settings — a write operation, not a read — and is scheduled for deprecation on March 31, 2027.

Choose Fabric 269 when: staged compute settings need to be changed using the beta contract.
Choose this operation when: the goal is only to read the staged Spark compute configuration via the beta contract.
