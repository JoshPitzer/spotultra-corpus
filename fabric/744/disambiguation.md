---
plane: Fabric
spotultra_id: "744"
operation_id: Items_DeleteShareSubscription
capability: shares/share-subscription/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/shareSubscriptions/{shareSubscriptionId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 744 — Items_DeleteShareSubscription

## Commonly confused with

### Fabric 743 — Items_DeleteShare

fabric/743 deletes a Share, the producer-side item, not a subscription.

Choose Fabric 743 when: you own the share and want to stop offering it.

### Fabric 807 — Items_UpdateShareSubscription

fabric/807 renames or re-describes a subscription but keeps it.

Choose Fabric 807 when: you want to keep the subscription and only change its name or description.

### Fabric 361 — ExternalDataSharesProvider_DeleteExternalDataShare

fabric/361 deletes an external data share, an older sharing feature separate from Share Subscriptions.

Choose Fabric 361 when: you are working with external data shares on an item.
