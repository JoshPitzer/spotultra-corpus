---
plane: Fabric
spotultra_id: "705"
operation_id: Items_ListDatamarts
capability: datamarts/datamarts/list-datamarts
method: GET
path: /v1/workspaces/{workspaceId}/datamarts
host: api.fabric.microsoft.com
is_write: false
document: evidence
---
# Fabric 705 — Items_ListDatamarts

## Spec source

`tools/sources/authoring/datamarts/actions/datamarts.json` — the operation located by `"x-spotultra-spotultra-id": "705"` on the Fabric plane.

## Fabric REST API specification

Pinned commit `6bc50a0b1502fce598bb0257fc077be07c7e2279` of
`https://github.com/microsoft/fabric-rest-api-specs`, file `datamart/swagger.json`, path key
`/workspaces/{workspaceId}/datamarts`, operation `Items_ListDatamarts`.

"Returns a list of datamarts from the specified workspace."

"This API supports [pagination](/rest/api/fabric/articles/pagination)."

## Application-owned decisions

Execution identity `delegated_only`: the pinned source's own identity-support table states User
`Yes` and Service principal/Managed identities `No` — a clean
negative, so `delegated_only`.

## Source truth versus application policy

The method, path, operation ID, parameters, request body, and response shape above are
Microsoft's own published interface, captured verbatim from the pinned specification. The
plane/id allocation, the derived `x-spotultra-operation` slug, the execution-identity
classification, and any decision listed above are application-owned, grounded in the pinned
source and recorded here rather than left implicit.

## Upstream change

The spec copy was brought to `datamart/swagger.json` paths["/workspaces/{workspaceId}/datamarts"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[value].items.members[+logicalId]`
