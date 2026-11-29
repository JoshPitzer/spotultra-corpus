---
plane: Fabric
spotultra_id: "249"
operation_id: Published_ExportExternalLibraries
capability: spark/published/export-external-libraries
method: GET
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/libraries/exportExternalLibraries
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 249 — Published_ExportExternalLibraries

## Commonly confused with

### Fabric 250 — Published_ListLibraries

This sibling returns a structured JSON listing of all published custom and external libraries rather than a downloadable `YML` export of external libraries alone.

Choose Fabric 250 when: the goal is a structured, paginated JSON list of all published libraries (custom and external).
Choose this operation when: the goal is a `YML` file export of just the published external libraries.

### Fabric 251 — Published_List_Libraries_(beta)

This sibling is the beta variant of listing published libraries, returning a `LibrariesPreview` JSON object grouped by file type, not a `YML` export.

Choose Fabric 251 when: an integration needs the beta JSON listing shape.
Choose this operation when: the goal is a `YML` export of published external libraries.

### Fabric 252 — Published_GetSparkCompute

This sibling returns the environment's published Spark compute settings, an entirely different resource from external libraries.

Choose Fabric 252 when: the question is about Spark compute configuration, not libraries.
Choose this operation when: the goal is to export the environment's published external libraries.

### Fabric 253 — Published_Get_Spark_Compute_(beta)

This sibling is the beta variant of getting published Spark compute settings, an entirely different resource from external libraries.

Choose Fabric 253 when: the goal is Spark compute settings via the beta contract.
Choose this operation when: the goal is to export the environment's published external libraries.
