---
plane: Fabric
spotultra_id: "253"
operation_id: Published_Get_Spark_Compute_(beta)
capability: spark/published/get-spark-compute
method: GET
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/sparkcompute?beta=true
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 253 — Published_Get_Spark_Compute_(beta)

## Use this when

- An existing integration was built against the beta `EnvironmentSparkComputePreview` shape and still expects `sparkProperties` as a plain object rather than a list.
- You're evaluating or developing against the beta Spark compute contract before deciding whether to migrate to the stable release shape.
- You need driver or executor memory reported as a free-form string, in the shape this beta contract returns it, rather than a constrained enum value.
- You want to read an environment's published Spark compute settings while an integration is still mid-migration off the dictionary-based `sparkProperties` format.
