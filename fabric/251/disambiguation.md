---
plane: Fabric
spotultra_id: "251"
operation_id: Published_List_Libraries_(beta)
capability: spark/published/list-libraries
method: GET
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/libraries?beta=true
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 251 — Published_List_Libraries_(beta)

## Commonly confused with

### Fabric 250 — Published_ListLibraries

This sibling is the stable, release version of listing published libraries, invoked with `?beta=false`, returning a flat `libraries` array instead of this operation's grouped `customLibraries`/`environmentYml` shape, and carries no deprecation notice.

Choose Fabric 250 when: the stable, non-deprecated release contract is wanted, or a new integration is being built.
Choose this operation when: an existing integration still depends on the beta `LibrariesPreview` response shape.

### Fabric 249 — Published_ExportExternalLibraries

This sibling exports the environment's published external libraries as a `YML` file rather than returning a JSON listing of libraries.

Choose Fabric 249 when: the goal is a downloadable `YML` export of external library definitions.
Choose this operation when: the goal is to enumerate published libraries as structured data using the beta contract.

### Fabric 252 — Published_GetSparkCompute

This sibling returns the environment's published Spark compute settings (driver/executor cores and memory, instance pool, runtime version) using the stable contract, not published libraries.

Choose Fabric 252 when: the question is about Spark compute configuration, not libraries.
Choose this operation when: the question is which libraries are published, not how compute is configured.

### Fabric 253 — Published_Get_Spark_Compute_(beta)

This sibling is the beta variant of getting published Spark compute settings — an entirely different resource (compute configuration, not libraries), though it shares this operation's beta/deprecation status.

Choose Fabric 253 when: the goal is Spark compute settings via the beta contract.
Choose this operation when: the goal is to list published libraries via the beta contract, not read compute settings.
