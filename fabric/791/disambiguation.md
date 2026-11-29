---
plane: Fabric
spotultra_id: "791"
operation_id: Items_GetShareSubscription
capability: shares/share-subscription/get
method: GET
path: /v1/workspaces/{workspaceId}/shareSubscriptions/{shareSubscriptionId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 791 — Items_GetShareSubscription

## Commonly confused with

### Fabric 790 — Items_ListShareSubscriptions

fabric/790 lists all subscriptions in a workspace but omits producer tenant details.

Choose Fabric 790 when: you do not know the subscription id yet.

### Fabric 789 — Items_GetShare

fabric/789 gets a Share, the producer-side item.

Choose Fabric 789 when: you own the share and want its invitation URL or status.

### Fabric 66 — ExternalDataSharesRecipient_GetExternalDataShareInvitationDetails

fabric/66 reads the details of an external data share invitation, part of an older sharing feature separate from Share Subscriptions.

Choose Fabric 66 when: you received an external data share invitation rather than a Share invitation URL.
