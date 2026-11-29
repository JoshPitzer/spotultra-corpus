---
plane: Fabric
spotultra_id: "791"
operation_id: Items_GetShareSubscription
capability: shares/share-subscription/get
method: GET
path: /v1/workspaces/{workspaceId}/shareSubscriptions/{shareSubscriptionId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 791 — Items_GetShareSubscription

## Use this when

- I want to know whether a subscription's shared content is provisioned yet.
- I need to know which producer tenant a subscription comes from.
- I want to check whether a producer revoked their share.
- I want to see which content version my subscription last synchronized.
