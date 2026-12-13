---
plane: Fabric
spotultra_id: "881"
operation_id: Items_List_Share_Policies_(beta)
capability: shares/share-subscription/list-share-policies
method: GET
path: /v1/workspaces/{workspaceId}/shareSubscriptions/{shareSubscriptionId}/sharePolicies?beta=true
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 881 — Items_List_Share_Policies_(beta)

## Commonly confused with

### Fabric 879 — Policies_List_(beta)

fabric/879 lists the producer's share policies, which the producer can change; this operation lists the read-only copy on the consumer's subscription.

Choose Fabric 879 when: you own the share.

### Fabric 880 — Items_List_Assets_(beta)

fabric/880 lists the subscription's assets, not its policies.

Choose Fabric 880 when: you want the items the subscription created.

### Fabric 913 — Items_Synchronize_(beta)

fabric/913 refreshes the subscription, policies included.

Choose Fabric 913 when: the list is empty or may be out of date.

### Fabric 791 — Items_GetShareSubscription

fabric/791 returns the subscription's status, such as `Expired` or `Revoked`.

Choose Fabric 791 when: you want to know whether access has already ended.
