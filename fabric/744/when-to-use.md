---
plane: Fabric
spotultra_id: "744"
operation_id: Items_DeleteShareSubscription
capability: shares/share-subscription/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/shareSubscriptions/{shareSubscriptionId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 744 — Items_DeleteShareSubscription

## Use this when

- I no longer need data from a producer and want to remove my subscription.
- A producer revoked their share and I want to clean up the subscription.
- I want to remove an expired subscription.
