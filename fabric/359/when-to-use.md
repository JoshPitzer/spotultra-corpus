---
plane: Fabric
spotultra_id: "359"
operation_id: ExternalDataSharesProvider_ListExternalDataSharesInItem
capability: external-data-shares/external-data-shares/list
method: GET
path: /v1/workspaces/{workspaceId}/items/{itemId}/externalDataShares
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 359 — ExternalDataSharesProvider_ListExternalDataSharesInItem

## Use this when

- I want to see which external data shares exist for one specific item I have read and reshare permission on.
- I need to check whether a particular Lakehouse or other item already has an external data share before creating a new one.
- I'm reviewing who outside the organization currently has access to data in one item, not the whole tenant.
- I need to find the ID of an existing external data share on this item so I can look up its details or revoke it.
- I want to confirm that an external data share on this item is still pending, active, revoked, or expired.
- I'm cleaning up sharing on a single item and need the full list of shares tied to it first.
