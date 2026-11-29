---
plane: Fabric
spotultra_id: "269"
operation_id: Staging_Update_Spark_Compute_(beta)
capability: spark/staging-spark-compute/update
method: PATCH
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/staging/sparkcompute?beta=true
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 269 — Staging_Update_Spark_Compute_(beta)

## Commonly confused with

### Fabric 267 — Staging_UpdateSparkCompute

This sibling is the stable, release version of updating staged Spark compute, invoked with `?beta=false`, accepting `sparkProperties` as a list rather than this operation's plain object, and carries no deprecation notice.

Choose Fabric 267 when: the stable, non-deprecated release contract is wanted, or a new integration is being built.
Choose this operation when: an existing integration still depends on the beta `UpdateEnvironmentSparkComputeRequestPreview` request/response shape.

### Fabric 266 — Staging_GetSparkCompute

This sibling reads the staged Spark compute configuration using the stable contract, rather than changing it.

Choose Fabric 266 when: the goal is only to see the staged configuration via the stable contract, without changing it.
Choose this operation when: staged compute settings need to be changed via the beta contract.

### Fabric 268 — Staging_Get_Spark_Compute_(beta)

This sibling reads the staged Spark compute settings using the beta contract — a read operation, not a write.

Choose Fabric 268 when: the goal is only to read staged compute settings via the beta contract, without changing them.
Choose this operation when: staged compute settings need to be changed via the beta contract.
