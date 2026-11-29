---
plane: Fabric
spotultra_id: "789"
operation_id: Items_GetShare
capability: shares/share/get
method: GET
path: /v1/workspaces/{workspaceId}/shares/{shareId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 789 — Items_GetShare

## Commonly confused with

### Fabric 845 — Items_GetShareDefinition

fabric/845 returns the share's definition (assets, recipients and policies) but not runtime state such as the invitation URL, status or version, which this operation returns.

Choose Fabric 845 when: you need the configured assets, recipients and policies.

### Fabric 788 — Items_ListShares

fabric/788 lists every share in a workspace.

Choose Fabric 788 when: you do not know the share id yet.

### Fabric 791 — Items_GetShareSubscription

fabric/791 gets a Share Subscription, the consumer-side item.

Choose Fabric 791 when: you are on the receiving side and want a subscription's status.

### Fabric 362 — ExternalDataSharesProvider_GetExternalDataShare

fabric/362 gets an external data share on an item, an older sharing feature separate from Share items.

Choose Fabric 362 when: you are working with external data shares created on an item.
