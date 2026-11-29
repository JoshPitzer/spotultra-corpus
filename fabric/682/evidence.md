---
plane: Fabric
spotultra_id: "682"
operation_id: Staging_DeleteDatasourceElement
capability: agents/data-agent/delete-datasource-element
method: DELETE
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources/{datasourceId}/elements
host: api.fabric.microsoft.com
is_write: true
document: evidence
---
# Fabric 682 — Staging_DeleteDatasourceElement

## Spec source

`tools/sources/authoring/agents/actions/data-agent.json` — the operation located by `"x-spotultra-spotultra-id": "682"` on the Fabric plane.

## Fabric REST API specification

Pinned commit `6bc50a0b1502fce598bb0257fc077be07c7e2279` of
`https://github.com/microsoft/fabric-rest-api-specs`, file `dataAgent/swagger.json`, path key
`/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources/{datasourceId}/elements`,
operation `Staging_DeleteDatasourceElement`.

"Deletes a schema element that is no longer present in the live schema from a staging datasource."

"> [!NOTE] > Data Agent configuration management is currently in Preview ([learn
more](/fabric/fundamentals/preview))."

## Application-owned decisions

Execution identity `either`: the pinned source's own identity-support table states User `Yes`
and Service principal/Managed identities `Yes`.

## Source truth versus application policy

The method, path, operation ID, parameters, request body, and response shape above are
Microsoft's own published interface, captured verbatim from the pinned specification. The
plane/id allocation, the derived `x-spotultra-operation` slug, the execution-identity
classification, and any decision listed above are application-owned, grounded in the pinned
source and recorded here rather than left implicit.
