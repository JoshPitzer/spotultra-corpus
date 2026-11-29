---
plane: Fabric
spotultra_id: "361"
operation_id: ExternalDataSharesProvider_DeleteExternalDataShare
capability: external-data-shares/external-data-shares/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/items/{itemId}/externalDataShares/{externalDataShareId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 361 — ExternalDataSharesProvider_DeleteExternalDataShare

## Use this when

- I have the ID of a specific external data share and want its record removed from this item entirely.
- I created an external data share by mistake, or with the wrong paths or recipient, and want it gone rather than just deactivated.
- I'm cleaning up old, already-revoked, or expired external data shares so they no longer clutter this item's share list.
- I want to permanently remove one external data share's record from the item, not just end the recipient's access while keeping the record.
- I need to delete an external data share on an item I have read and reshare permission on, without needing tenant administrator rights.
