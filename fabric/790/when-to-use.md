---
plane: Fabric
spotultra_id: "790"
operation_id: Items_ListShareSubscriptions
capability: shares/share-subscription/list
method: GET
path: /v1/workspaces/{workspaceId}/shareSubscriptions
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 790 — Items_ListShareSubscriptions

## Use this when

- I want to see which shares my workspace is subscribed to.
- I need the id of a Share Subscription before reading, updating or deleting it.
- I want to find subscriptions that are pending, revoked or expired.
- I want the subscriptions in one folder only.
