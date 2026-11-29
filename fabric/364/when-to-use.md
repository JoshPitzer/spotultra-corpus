---
plane: Fabric
spotultra_id: "364"
operation_id: ExternalDataSharesProvider_RevokeExternalDataShare
capability: external-data-shares/external-data-shares/revoke
method: POST
path: /v1/workspaces/{workspaceId}/items/{itemId}/externalDataShares/{externalDataShareId}/revoke
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 364 — ExternalDataSharesProvider_RevokeExternalDataShare

## Use this when

- I own or have reshare permission on an item and need to end a specific external recipient's access to it.
- A partnership that used an external data share on my item has ended and access should stop now.
- I need to revoke one external data share I created, without needing tenant administrator rights.
- I want to shut off access for a share on my item while keeping the share's record for future reference, rather than deleting it.
- I suspect a recipient of a share on my item should no longer have access and want that access ended immediately.
