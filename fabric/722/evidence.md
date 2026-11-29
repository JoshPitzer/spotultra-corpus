---
plane: Fabric
spotultra_id: "722"
operation_id: Items_Get_Downstream_Relations_(beta)
capability: fabric-items/item-relations/get-downstream-relations
method: GET
path: /v1/workspaces/{workspaceId}/items/{itemId}/relations/downstream?beta=true
host: api.fabric.microsoft.com
is_write: false
document: evidence
---
# Fabric 722 — Items_Get_Downstream_Relations_(beta)

## Spec source

`tools/sources/authoring/fabric-items/actions/item-relations.json` — the operation located by `"x-spotultra-spotultra-id": "722"` on the Fabric plane.

## Fabric REST API specification

Pinned commit `6bc50a0b1502fce598bb0257fc077be07c7e2279` of
`https://github.com/microsoft/fabric-rest-api-specs`, file `platform/swagger.json`, path key
`/workspaces/{workspaceId}/items/{itemId}/relations/downstream?beta=true`, operation
`Items_Get_Downstream_Relations_(beta)`.

"Gets downstream relations for an item."

"> [!NOTE] > This API is part of a Beta release and is provided for evaluation and development
purposes only. It may change based on feedback and is not recommended for production use. **When
calling this API, callers must specify `true` as the value for the query parameter `beta`.**"

## Application-owned decisions

The `beta` query member is fixed application policy: the pinned source requires exactly `true`
(description: "callers must specify `true` as the value for the query parameter `beta`"). The
value directory sends `true` on every call.

Execution identity `either`: the pinned source's own identity-support table states User `Yes`
and Service principal/Managed identities `Yes`.

## Source truth versus application policy

The method, path, operation ID, parameters, request body, and response shape above are
Microsoft's own published interface, captured verbatim from the pinned specification. The
plane/id allocation, the derived `x-spotultra-operation` slug, the execution-identity
classification, and any decision listed above are application-owned, grounded in the pinned
source and recorded here rather than left implicit.
