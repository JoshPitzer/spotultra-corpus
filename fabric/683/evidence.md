---
plane: Fabric
spotultra_id: "683"
operation_id: Staging_DeleteDatasourceFewshot
capability: agents/data-agent/delete-datasource-fewshot
method: DELETE
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources/{datasourceId}/fewshots/{fewShotId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---
# Fabric 683 — Staging_DeleteDatasourceFewshot

## Spec source

`tools/sources/authoring/agents/actions/data-agent.json` — the operation located by `"x-spotultra-spotultra-id": "683"` on the Fabric plane.

## Fabric REST API specification

Pinned commit `6bc50a0b1502fce598bb0257fc077be07c7e2279` of
`https://github.com/microsoft/fabric-rest-api-specs`, file `dataAgent/swagger.json`, path key
`/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources/{datasourceId}/fewshots/{fewShotId}`,
operation `Staging_DeleteDatasourceFewshot`.

"Deletes a specific staging fewshot."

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
