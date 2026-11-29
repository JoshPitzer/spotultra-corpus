---
plane: Fabric
spotultra_id: "743"
operation_id: Items_DeleteShare
capability: shares/share/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/shares/{shareId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 743 — Items_DeleteShare

## Commonly confused with

### Fabric 744 — Items_DeleteShareSubscription

fabric/744 deletes a Share Subscription, the consumer-side item, not the producer's Share.

Choose Fabric 744 when: you are on the receiving side and want to remove a subscription.

### Fabric 361 — ExternalDataSharesProvider_DeleteExternalDataShare

fabric/361 deletes an external data share on an item, an older sharing feature separate from Share items.

Choose Fabric 361 when: you are working with external data shares created on a lakehouse or other item.

### Fabric 846 — Items_UpdateShareDefinition

fabric/846 replaces a share's assets, recipients and policies but keeps the share.

Choose Fabric 846 when: you want to change what the share offers rather than remove it.
