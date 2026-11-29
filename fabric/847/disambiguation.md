---
plane: Fabric
spotultra_id: "847"
operation_id: Items_CreateShareSubscription
capability: shares/share-subscription/create
method: POST
path: /v1/workspaces/{workspaceId}/shareSubscriptions
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 847 — Items_CreateShareSubscription

## Commonly confused with

### Fabric 844 — Items_CreateShare

fabric/844 creates a Share, the producer-side item that generates the invitation; this operation consumes an invitation.

Choose Fabric 844 when: you are the producer and want to offer data.

### Fabric 67 — ExternalDataSharesRecipient_AcceptExternalDataShareInvitation

fabric/67 accepts an external data share invitation, an older sharing feature separate from Share Subscriptions.

Choose Fabric 67 when: your invitation is an external data share invitation rather than a Share invitation URL.

### Fabric 791 — Items_GetShareSubscription

fabric/791 reads an existing subscription's status.

Choose Fabric 791 when: the subscription already exists and you are waiting for it to become active.
