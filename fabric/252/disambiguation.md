---
plane: Fabric
spotultra_id: "252"
operation_id: Published_GetSparkCompute
capability: spark/published/get-spark-compute
method: GET
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/sparkcompute?beta=false
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 252 — Published_GetSparkCompute

## Commonly confused with

### Fabric 250 — Published_ListLibraries

This sibling lists the environment's published libraries rather than reading its Spark compute configuration.

Choose Fabric 250 when: the question is which libraries are published, not how compute is configured.
Choose this operation when: the question is about published Spark compute settings.

### Fabric 251 — Published_List_Libraries_(beta)

This sibling is the beta variant of listing published libraries, an entirely different resource from Spark compute.

Choose Fabric 251 when: the goal is a beta-contract listing of published libraries.
Choose this operation when: the goal is to read the environment's published Spark compute settings.

### Fabric 249 — Published_ExportExternalLibraries

This sibling exports published external libraries as a `YML` file rather than reading Spark compute settings.

Choose Fabric 249 when: the goal is a `YML` export of published external libraries.
Choose this operation when: the goal is to read published Spark compute settings.

### Fabric 253 — Published_Get_Spark_Compute_(beta)

This sibling is the beta variant of getting published Spark compute settings, invoked with `?beta=true`, returning `sparkProperties` as a plain object rather than an array and `driverMemory`/`executorMemory` as free-form strings, and is scheduled for deprecation on March 31, 2027.

Choose Fabric 253 when: an integration still calling the deprecated beta contract needs the preview response shape.
Choose this operation when: the stable, non-deprecated release contract for reading published Spark compute is wanted.
