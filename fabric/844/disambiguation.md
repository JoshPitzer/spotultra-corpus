---
plane: Fabric
spotultra_id: "844"
operation_id: Items_CreateShare
capability: shares/share/create
method: POST
path: /v1/workspaces/{workspaceId}/shares
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 844 — Items_CreateShare

## Commonly confused with

### Fabric 360 — ExternalDataSharesProvider_CreateExternalDataShare

fabric/360 creates an external data share on a single item, an older sharing feature separate from Share items.

Choose Fabric 360 when: you want an external data share on a lakehouse or other item.

### Fabric 847 — Items_CreateShareSubscription

fabric/847 creates a Share Subscription on the consumer side from an invitation URL; this operation creates the producer's share.

Choose Fabric 847 when: you received an invitation and want to subscribe to someone else's share.

### Fabric 846 — Items_UpdateShareDefinition

fabric/846 replaces the definition of a share that already exists.

Choose Fabric 846 when: the share exists and you want to change its content.

### Fabric 344 — Items_CreateItem

fabric/344 creates an item of any type generically; this operation is the share-specific create.

Choose Fabric 344 when: you are creating an item of another type.
