---
plane: Fabric
spotultra_id: "700"
operation_id: Staging_CreateDatasource
capability: agents/data-agent/create-datasource
method: POST
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources
host: api.fabric.microsoft.com
is_write: true
document: evidence
---
# Fabric 700 — Staging_CreateDatasource

## Spec source

`tools/sources/authoring/agents/actions/data-agent.json` — the operation located by `"x-spotultra-spotultra-id": "700"` on the Fabric plane.

## Fabric REST API specification

Pinned commit `6bc50a0b1502fce598bb0257fc077be07c7e2279` of
`https://github.com/microsoft/fabric-rest-api-specs`, file `dataAgent/swagger.json`, path key
`/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources`, operation
`Staging_CreateDatasource`.

"Creates a datasource in the staging environment of the specified DataAgent."

"> [!NOTE] > Data Agent configuration management is currently in Preview ([learn
more](/fabric/fundamentals/preview))."

## Application-owned decisions

Execution identity `either`: the pinned source's own identity-support table states User `Yes`
and Service principal/Managed identities `Yes`.

## Source truth versus application policy

The method, path, operation ID, parameters and request body above are
Microsoft's own published interface, captured verbatim from the pinned specification. The
plane/id allocation, the derived `x-spotultra-operation` slug, the execution-identity
classification, and any decision listed above are application-owned, grounded in the pinned
source and recorded here rather than left implicit.

## Service behaviour

Microsoft's specification describes the answer with the member names the datasource reads use. On 2026-12-24 (UTC), in a development tenant, ten creates answered 201 with other names: the ID as `Id`, the type as a number (0 for a Fabric item, 1 for a lakehouse in tables-only mode), and `DisplayName`, `ItemReference`, `FabricItemType` and `LakehouseReference`. The reference that does not apply is null, and so is the item type of a tables-only lakehouse. The spec copy and the contract describe this answer, and only for this operation. The members that were null in every answer are left out.
