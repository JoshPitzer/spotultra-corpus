---
plane: Fabric
spotultra_id: "880"
operation_id: Items_List_Assets_(beta)
capability: shares/share-subscription/list-assets
method: GET
path: /v1/workspaces/{workspaceId}/shareSubscriptions/{shareSubscriptionId}/assets?beta=true
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 880 — Items_List_Assets_(beta)

## Commonly confused with

### Fabric 877 — Assets_List_(beta)

fabric/877 lists the assets of a producer's Share, the items offered; this operation lists the items provisioned on the consumer side.

Choose Fabric 877 when: you own the share.

### Fabric 881 — Items_List_Share_Policies_(beta)

fabric/881 lists the subscription's policies, not its assets.

Choose Fabric 881 when: you want the expiration that constrains your access.

### Fabric 913 — Items_Synchronize_(beta)

fabric/913 provisions or refreshes the subscription's items; this operation only lists them.

Choose Fabric 913 when: the list is empty or out of date.

### Fabric 859 — Items_Preview_Share_(beta)

fabric/859 shows the items a producer offers before you subscribe.

Choose Fabric 859 when: you have not subscribed yet.

### Fabric 791 — Items_GetShareSubscription

fabric/791 returns the subscription's status, producer tenant and version.

Choose Fabric 791 when: you want the subscription's state rather than its items.
