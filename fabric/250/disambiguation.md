---
plane: Fabric
spotultra_id: "250"
operation_id: Published_ListLibraries
capability: spark/published/list-libraries
method: GET
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/libraries?beta=false
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 250 — Published_ListLibraries

## Commonly confused with

### Fabric 251 — Published_List_Libraries_(beta)

This sibling is the beta variant of listing published libraries, invoked with `?beta=true`, returning a different response shape (`customLibraries` grouped by file type plus a raw `environmentYml` string, instead of a flat `libraries` array), and is scheduled for deprecation on March 31, 2027.

Choose Fabric 251 when: an integration still calling the deprecated beta contract needs the `LibrariesPreview` shape.
Choose this operation when: the stable, non-deprecated release contract for listing published libraries is wanted.

### Fabric 249 — Published_ExportExternalLibraries

This sibling exports the environment's published external libraries as a `YML` file rather than returning a JSON list of all custom and external libraries.

Choose Fabric 249 when: the goal is a downloadable `YML` export of external library definitions.
Choose this operation when: the goal is to enumerate all published libraries (custom and external) as structured data.

### Fabric 252 — Published_GetSparkCompute

This sibling returns the environment's published Spark compute settings (driver/executor cores and memory, instance pool, runtime version) rather than its published libraries.

Choose Fabric 252 when: the question is about Spark compute configuration, not libraries.
Choose this operation when: the question is which libraries are published, not how compute is configured.

### Fabric 253 — Published_Get_Spark_Compute_(beta)

This sibling is the beta variant of getting published Spark compute settings, an entirely different resource (compute configuration, not libraries) and deprecated March 31, 2027.

Choose Fabric 253 when: an integration still calling the deprecated beta Spark compute contract needs compute settings.
Choose this operation when: the goal is to list published libraries, not read compute settings.
