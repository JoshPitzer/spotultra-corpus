---
plane: Fabric
spotultra_id: "790"
operation_id: Items_ListShareSubscriptions
capability: shares/share-subscription/list
method: GET
path: /v1/workspaces/{workspaceId}/shareSubscriptions
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 790 — Items_ListShareSubscriptions

## Commonly confused with

### Fabric 791 — Items_GetShareSubscription

fabric/791 returns one subscription by id and includes the producer tenant details that the list leaves out.

Choose Fabric 791 when: you know the id or need the producer tenant.

### Fabric 788 — Items_ListShares

fabric/788 lists Shares, the producer-side items.

Choose Fabric 788 when: you want the shares your workspace offers.

### Fabric 89 — ExternalDataSharesProvider_ListExternalDataShares

fabric/89 is an admin list of external data shares across the tenant, an older sharing feature separate from Share Subscriptions.

Choose Fabric 89 when: you are a tenant admin reviewing external data shares.
