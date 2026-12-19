---
plane: Fabric
spotultra_id: "908"
operation_id: Recipients_Bulk_Add_(beta)
capability: shares/share/bulk-add
method: POST
path: /v1/workspaces/{workspaceId}/shares/{shareId}/recipients/bulkAdd?beta=true
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 908 — Recipients_Bulk_Add_(beta)

## Spec source

`tools/sources/authoring/shares/actions/share.json` — the operation located by `"x-spotultra-spotultra-id": "908"` on the Fabric plane.

## Observed service behavior

The spec states what the caller needs but not what a recipient needs. On 2026-12-18 (UTC), in the test
tenant, this operation added a user recipient to a share whose only asset was a lakehouse with OneLake
security on. While the user had no role on the workspace, and again after being given the Viewer role,
it answered 400 with error code `ShareValidationErrorCode` and the message `Share validation failed
for recipientAccess: Recipient '<name>' does not have read access to shared asset '<itemId>'.` After
the user's role was changed to Contributor, the same request answered 200 and listed the recipient
with `invitationAcceptanceStatus` `Pending`. The recipient was a user in the same tenant as the
share. A recipient needs read access to every asset in the share, including its data. The contract
cannot express a requirement on the recipient's access, so the card states it.

## Upstream source

- Repository: https://github.com/microsoft/fabric-rest-api-specs.git
- Commit: `f9be01fed991e2cb7d96f003dbd0ca09efaf870a`, committed 2026-12-08
- Location: `share/swagger.json` paths["/workspaces/{workspaceId}/shares/{shareId}/recipients/bulkAdd?beta=true"].post
- https://github.com/microsoft/fabric-rest-api-specs/blob/f9be01fed991e2cb7d96f003dbd0ca09efaf870a/share/swagger.json
