---
plane: Fabric
spotultra_id: "847"
operation_id: Items_CreateShareSubscription
capability: shares/share-subscription/create
method: POST
path: /v1/workspaces/{workspaceId}/shareSubscriptions
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 847 — Items_CreateShareSubscription

## Use this when

- A producer sent me a share invitation URL and I want to receive the shared data in my workspace.
- I want to subscribe to another tenant's share and place the subscription in a specific folder.
- I am automating the onboarding of partner data shares.
- My earlier subscription was deleted and I have a new invitation to subscribe again.
