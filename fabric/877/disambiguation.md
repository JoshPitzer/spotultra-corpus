---
plane: Fabric
spotultra_id: "877"
operation_id: Assets_List_(beta)
capability: shares/share/list
method: GET
path: /v1/workspaces/{workspaceId}/shares/{shareId}/assets?beta=true
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 877 — Assets_List_(beta)

## Commonly confused with

### Fabric 878 — Recipients_List_(beta)

fabric/878 lists the share's recipients, not its assets.

Choose Fabric 878 when: you want to know who the share is offered to.

### Fabric 879 — Policies_List_(beta)

fabric/879 lists the share's policies, such as its expiration.

Choose Fabric 879 when: you want the share's policies.

### Fabric 880 — Items_List_Assets_(beta)

fabric/880 lists the items provisioned on the consumer side of a Share Subscription; this operation lists what the producer's share offers.

Choose Fabric 880 when: you are the recipient and want the items in your workspace.

### Fabric 845 — Items_GetShareDefinition

fabric/845 returns the whole share definition (assets, recipients and policies) as Base64 parts.

Choose Fabric 845 when: you want the complete configuration in one call, for example to edit and redeploy it.

### Fabric 905 — Assets_Bulk_Add_(beta)

fabric/905 adds assets to the share.

Choose Fabric 905 when: you want to change which items the share offers.
