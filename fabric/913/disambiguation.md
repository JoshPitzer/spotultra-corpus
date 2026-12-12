---
plane: Fabric
spotultra_id: "913"
operation_id: Items_Synchronize_(beta)
capability: shares/share-subscription/synchronize
method: POST
path: /v1/workspaces/{workspaceId}/shareSubscriptions/{shareSubscriptionId}/synchronize?beta=true
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 913 — Items_Synchronize_(beta)

## Commonly confused with

### Fabric 847 — Items_CreateShareSubscription

fabric/847 creates the subscription from an invitation URL; this operation provisions and refreshes its content.

Choose Fabric 847 when: you have not subscribed yet.

### Fabric 791 — Items_GetShareSubscription

fabric/791 reads the subscription's status and last synchronized version without changing anything.

Choose Fabric 791 when: you only want to check status.

### Fabric 880 — Items_List_Assets_(beta)

fabric/880 lists the items a synchronization provisioned.

Choose Fabric 880 when: you want the resulting items.

### Fabric 807 — Items_UpdateShareSubscription

fabric/807 changes the subscription's name and description.

Choose Fabric 807 when: you want to rename the subscription.

### Fabric 67 — ExternalDataSharesRecipient_AcceptExternalDataShareInvitation

fabric/67 accepts an external data share invitation, an older sharing feature separate from Share Subscriptions.

Choose Fabric 67 when: your data comes from an external data share.
