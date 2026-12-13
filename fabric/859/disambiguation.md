---
plane: Fabric
spotultra_id: "859"
operation_id: Items_Preview_Share_(beta)
capability: shares/share/preview-share
method: GET
path: /v1/tenants/{producerTenantId}/workspaces/{producerWorkspaceId}/shares/{producerShareId}/preview?beta=true
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 859 — Items_Preview_Share_(beta)

## Commonly confused with

### Fabric 789 — Items_GetShare

fabric/789 reads a Share in the producer's own workspace, with its invitation URL, status and version; this operation is the recipient's view of a share offered to them.

Choose Fabric 789 when: you own the share.

### Fabric 847 — Items_CreateShareSubscription

fabric/847 accepts an offer by creating a Share Subscription from the invitation URL; this operation only looks at the offer.

Choose Fabric 847 when: you have decided to accept the share.

### Fabric 880 — Items_List_Assets_(beta)

fabric/880 lists the items provisioned in your workspace after you have subscribed and synchronized.

Choose Fabric 880 when: you already have a Share Subscription.

### Fabric 66 — ExternalDataSharesRecipient_GetExternalDataShareInvitationDetails

fabric/66 reads the details of an external data share invitation, an older sharing feature separate from Share items.

Choose Fabric 66 when: you received an external data share invitation rather than a Share offer.
