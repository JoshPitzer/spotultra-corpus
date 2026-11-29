---
plane: Fabric
spotultra_id: "360"
operation_id: ExternalDataSharesProvider_CreateExternalDataShare
capability: external-data-shares/external-data-shares/create
method: POST
path: /v1/workspaces/{workspaceId}/items/{itemId}/externalDataShares
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 360 — ExternalDataSharesProvider_CreateExternalDataShare

## Use this when

- I need to give someone outside my organization access to a specific Files or Tables path in my Lakehouse or other item.
- I want to invite an external user, by their email address, to access selected data in this item.
- I want to invite an external organization's service principal to programmatically access selected data in this item.
- I need to share multiple folders or tables from the same item with one external recipient at once.
- I want to start an external data share so a partner can accept the invitation and begin consuming the shared paths.
- I need to restrict what an external recipient can reach to specific paths rather than the whole item.
