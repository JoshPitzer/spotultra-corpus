---
plane: Fabric
spotultra_id: "729"
operation_id: RecoverableItems_RecoverItem
capability: workspaces-folders/recoverable-items/recover-item
method: POST
path: /v1/workspaces/{workspaceId}/recoverableItems/{itemId}/recover
host: api.fabric.microsoft.com
is_write: true
document: evidence
---
# Fabric 729 — RecoverableItems_RecoverItem

## Spec source

`tools/sources/authoring/workspaces-folders/actions/recoverable-items.json` — the operation located by `"x-spotultra-spotultra-id": "729"` on the Fabric plane.

## Fabric REST API specification

Pinned commit `6bc50a0b1502fce598bb0257fc077be07c7e2279` of
`https://github.com/microsoft/fabric-rest-api-specs`, file `platform/swagger.json`, path key
`/workspaces/{workspaceId}/recoverableItems/{itemId}/recover`, operation
`RecoverableItems_RecoverItem`.

"Recovers a soft-deleted item in the specified workspace."

"Recovers a soft-deleted Fabric item to the Active provision state in the specified workspace.
If the item has child items, all of them are recovered as well."

## Application-owned decisions

Execution identity `delegated_only` is a conservative routing policy of the corpus for this
generic recovery operation. The pinned source states User `Yes`, and for Service
principal/Managed identities: "When the item type in the call is supported. Check the
corresponding API for the item type you're calling, to see if your call is supported. For
example, semantic models are supported." Because application support depends on the runtime item
type, the corpus routes this generic operation through a signed-in user rather than assuming
application support. This does not claim that Microsoft rejects service principals or managed
identities for every recoverable item type.

## Source truth versus application policy

The method, path, operation ID, parameters, request body, and response shape above are
Microsoft's own published interface, captured verbatim from the pinned specification. The
plane/id allocation, the derived `x-spotultra-operation` slug, the execution-identity
classification, and any decision listed above are application-owned, grounded in the pinned
source and recorded here rather than left implicit.

## Upstream change

The spec copy was brought to `platform/swagger.json` paths["/workspaces/{workspaceId}/recoverableItems/{itemId}/recover"].post in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[value].items.members[+logicalId]`
