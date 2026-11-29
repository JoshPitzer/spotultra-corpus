---
plane: Fabric
spotultra_id: "806"
operation_id: Items_UpdateShare
capability: shares/share/update
method: PATCH
path: /v1/workspaces/{workspaceId}/shares/{shareId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 806 — Items_UpdateShare

## Commonly confused with

### Fabric 846 — Items_UpdateShareDefinition

fabric/846 replaces the share's assets, recipients and policies; this operation only changes name, description and label.

Choose Fabric 846 when: you need to change what the share offers or to whom.

### Fabric 807 — Items_UpdateShareSubscription

fabric/807 updates a Share Subscription's name or description on the consumer side.

Choose Fabric 807 when: you are renaming a subscription, not a share.

### Fabric 351 — Items_UpdateItem

fabric/351 updates any item's name and description generically; this operation is the share-specific update and also accepts sensitivity label settings.

Choose Fabric 351 when: you are updating an item of another type.
