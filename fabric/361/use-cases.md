---
plane: Fabric
spotultra_id: "361"
operation_id: ExternalDataSharesProvider_DeleteExternalDataShare
capability: external-data-shares/external-data-shares/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/items/{itemId}/externalDataShares/{externalDataShareId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 361 — ExternalDataSharesProvider_DeleteExternalDataShare

## 1. Removing a mistaken share

An item owner created an external data share with the wrong recipient's email address. Deleting that share by its ID removes it entirely, so it doesn't linger as a stray invitation the wrong person could still accept.

## 2. Cleaning up stale shares

An item accumulates several expired or long-revoked external data shares that no longer serve any purpose. Deleting each one by ID clears them out of the item's share list, leaving only the shares that are still relevant.

## 3. Removing a share after the engagement ends

A time-boxed partnership that used an external data share to hand off data has concluded, and the share's record is no longer needed for any ongoing reference. Deleting the share by its ID removes the record from the item entirely.
