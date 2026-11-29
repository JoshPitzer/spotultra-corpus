---
plane: Fabric
spotultra_id: "788"
operation_id: Items_ListShares
capability: shares/share/list
method: GET
path: /v1/workspaces/{workspaceId}/shares
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 788 — Items_ListShares

## Commonly confused with

### Fabric 789 — Items_GetShare

fabric/789 returns one share by id; this operation lists all shares in a workspace.

Choose Fabric 789 when: you already know the share id.

### Fabric 790 — Items_ListShareSubscriptions

fabric/790 lists Share Subscriptions, the consumer-side items, not the producer's shares.

Choose Fabric 790 when: you want the subscriptions a workspace holds to other tenants' shares.

### Fabric 359 — ExternalDataSharesProvider_ListExternalDataSharesInItem

fabric/359 lists external data shares on one item, an older sharing feature separate from Share items.

Choose Fabric 359 when: you are working with external data shares created on an item.

### Fabric 343 — Items_ListItems

fabric/343 lists all items in a workspace of any type; this operation returns only shares, with their share properties.

Choose Fabric 343 when: you need items of every type.
