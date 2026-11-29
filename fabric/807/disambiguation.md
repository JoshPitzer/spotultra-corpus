---
plane: Fabric
spotultra_id: "807"
operation_id: Items_UpdateShareSubscription
capability: shares/share-subscription/update
method: PATCH
path: /v1/workspaces/{workspaceId}/shareSubscriptions/{shareSubscriptionId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 807 — Items_UpdateShareSubscription

## Commonly confused with

### Fabric 806 — Items_UpdateShare

fabric/806 updates a Share (the producer-side item) and also accepts sensitivity label settings.

Choose Fabric 806 when: you own the share and want to rename or relabel it.

### Fabric 744 — Items_DeleteShareSubscription

fabric/744 deletes the subscription instead of changing it.

Choose Fabric 744 when: you no longer need the subscription.

### Fabric 351 — Items_UpdateItem

fabric/351 updates any item's name and description generically; this operation is the subscription-specific update.

Choose Fabric 351 when: you are updating an item of another type.
