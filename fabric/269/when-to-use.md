---
plane: Fabric
spotultra_id: "269"
operation_id: Staging_Update_Spark_Compute_(beta)
capability: spark/staging-spark-compute/update
method: PATCH
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/staging/sparkcompute?beta=true
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 269 — Staging_Update_Spark_Compute_(beta)

## Use this when

- An existing integration was built against the beta `UpdateEnvironmentSparkComputeRequestPreview` shape and still submits `sparkProperties` as a plain object rather than a list.
- You need to change staged driver or executor memory using a free-form string value, in the format this beta contract expects.
- You're evaluating or developing against the beta staged-compute update contract before deciding whether to migrate to the stable release shape.
- You want to remove a staged Spark property by setting its value to null while an integration is still mid-migration off the dictionary-based `sparkProperties` format.
