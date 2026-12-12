---
plane: Fabric
spotultra_id: "913"
operation_id: Items_Synchronize_(beta)
capability: shares/share-subscription/synchronize
method: POST
path: /v1/workspaces/{workspaceId}/shareSubscriptions/{shareSubscriptionId}/synchronize?beta=true
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 913 — Items_Synchronize_(beta)

## Use this when

- I created a share subscription and its status is still `Pending`.
- I want the shared items to appear in my workspace.
- The producer changed what the share offers and I want my copy updated.
- I want to refresh the expiration and other policies from the producer.
