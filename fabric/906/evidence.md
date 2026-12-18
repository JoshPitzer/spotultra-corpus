---
plane: Fabric
spotultra_id: "906"
operation_id: Assets_Bulk_Remove_(beta)
capability: shares/share/bulk-remove
method: POST
path: /v1/workspaces/{workspaceId}/shares/{shareId}/assets/bulkRemove?beta=true
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 906 — Assets_Bulk_Remove_(beta)

## Spec source

`tools/sources/authoring/shares/actions/share.json` — the operation located by `"x-spotultra-spotultra-id": "906"` on the Fabric plane.

## Observed service behavior

The spec does not say that a share must keep an asset. On 2026-12-18 (UTC), in the test tenant, this
operation was asked to remove the only asset, a lakehouse, of a share. It answered 400 with error code
`ShareValidationErrorCode` and the message `Share validation failed for items: Removing these assets
would leave share <shareId> with no assets. A share must currently retain at least one asset.` It gave
the same answer after the share's only recipient was removed (Fabric 909), with the share's expiration
policy still in place. Writing a definition with no assets through Fabric 846 was refused too, so
deleting the share (Fabric 743) is the only way to remove its last asset. The contract cannot express
a requirement on the share's state, so the card states it.

## Upstream source

- Repository: https://github.com/microsoft/fabric-rest-api-specs.git
- Commit: `f9be01fed991e2cb7d96f003dbd0ca09efaf870a`, committed 2026-12-08
- Location: `share/swagger.json` paths["/workspaces/{workspaceId}/shares/{shareId}/assets/bulkRemove?beta=true"].post
- https://github.com/microsoft/fabric-rest-api-specs/blob/f9be01fed991e2cb7d96f003dbd0ca09efaf870a/share/swagger.json
