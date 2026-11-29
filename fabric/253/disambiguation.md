---
plane: Fabric
spotultra_id: "253"
operation_id: Published_Get_Spark_Compute_(beta)
capability: spark/published/get-spark-compute
method: GET
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/sparkcompute?beta=true
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 253 — Published_Get_Spark_Compute_(beta)

## Commonly confused with

### Fabric 252 — Published_GetSparkCompute

This sibling is the stable, release version of getting published Spark compute, invoked with `?beta=false`, returning `sparkProperties` as a list rather than this operation's plain object, and carries no deprecation notice.

Choose Fabric 252 when: the stable, non-deprecated release contract is wanted, or a new integration is being built.
Choose this operation when: an existing integration still depends on the beta `EnvironmentSparkComputePreview` response shape.

### Fabric 250 — Published_ListLibraries

This sibling lists the environment's published libraries rather than reading its Spark compute configuration.

Choose Fabric 250 when: the question is which libraries are published, not how compute is configured.
Choose this operation when: the question is about published Spark compute settings via the beta contract.

### Fabric 251 — Published_List_Libraries_(beta)

This sibling is the beta variant of listing published libraries, an entirely different resource from Spark compute, though it shares this operation's beta/deprecation status.

Choose Fabric 251 when: the goal is a beta-contract listing of published libraries.
Choose this operation when: the goal is to read published Spark compute settings via the beta contract.

### Fabric 249 — Published_ExportExternalLibraries

This sibling exports published external libraries as a `YML` file rather than reading Spark compute settings.

Choose Fabric 249 when: the goal is a `YML` export of published external libraries.
Choose this operation when: the goal is to read published Spark compute settings via the beta contract.
