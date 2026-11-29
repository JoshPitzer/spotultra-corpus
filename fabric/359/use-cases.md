---
plane: Fabric
spotultra_id: "359"
operation_id: ExternalDataSharesProvider_ListExternalDataSharesInItem
capability: external-data-shares/external-data-shares/list
method: GET
path: /v1/workspaces/{workspaceId}/items/{itemId}/externalDataShares
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 359 — ExternalDataSharesProvider_ListExternalDataSharesInItem

## 1. Checking existing shares before adding a new one

A Lakehouse owner is about to share another folder externally and wants to first see what's already shared out of the item, to avoid duplicating an existing share or exposing more than intended. Listing the item's external data shares shows every current grant, its paths, and its recipient before the new share is created.

## 2. Finding a share to revoke

A workspace member knows a particular item has an external data share that needs to be ended, but doesn't have the share's ID. Listing the item's external data shares surfaces the ID and recipient of each share on that item, so the correct one can be identified before revoking it.

## 3. Item-level sharing review

Someone with read and reshare permission on a specific Lakehouse or other item wants to confirm which external parties can currently reach it, without needing tenant administrator access. Listing the item's external data shares gives that person the exact set of shares tied to the item they're responsible for.
