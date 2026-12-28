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

## Live verification

Called on 2026-12-13 in scratch Fabric workspaces, with a user token:

- Recovering a soft-deleted notebook answered `202` with `Location`, `x-ms-operation-id` and `Retry-After`. The operation reached `Succeeded`, and its result was a JSON array holding one entry with `id`, `type`, `displayName`, `description` and `workspaceId`.
- Recovering a soft-deleted lakehouse answered the same way. The recoverable items list showed its SQL analytics endpoint as its child, and the result array held two entries, the lakehouse and the endpoint.
- All four recoveries answered `202`; none returned the result synchronously.

The spec gives the `200` body as `platform.Items`, an object with a `value` list, and no object came back. The spec copy now gives the `200` body as an array of `common.Item`, and the contract's `200` has an array root whose entries carry the members of `common.Item`, all optional except `type`. The contract has no discriminator on `defaultIdentity.type`: Spotultra MCP accepts discriminators only below an object root, so the identity members are plain optional members. The request ids are kept with the audit records outside this repository; the corpus holds no GUIDs.

## Paginated reports

On 2026-12-27 (UTC), in a development tenant, two paginated reports were deleted with Fabric 675,
and the list of recoverable items (Fabric 725) stayed empty. Microsoft's
[page on retention and recovery](https://learn.microsoft.com/fabric/admin/retention-recovery)
does not name the type among those that can be recovered.
