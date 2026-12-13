---
plane: Fabric
spotultra_id: "878"
operation_id: Recipients_List_(beta)
capability: shares/share/list
method: GET
path: /v1/workspaces/{workspaceId}/shares/{shareId}/recipients?beta=true
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 878 — Recipients_List_(beta)

## Commonly confused with

### Fabric 877 — Assets_List_(beta)

fabric/877 lists the share's assets, not its recipients.

Choose Fabric 877 when: you want to know which items the share offers.

### Fabric 879 — Policies_List_(beta)

fabric/879 lists the share's policies.

Choose Fabric 879 when: you want the share's expiration or other policies.

### Fabric 908 — Recipients_Bulk_Add_(beta)

fabric/908 adds recipients to the share.

Choose Fabric 908 when: you want to offer the share to more users or service principals.

### Fabric 359 — ExternalDataSharesProvider_ListExternalDataSharesInItem

fabric/359 lists the external data shares created on an item, an older sharing feature separate from Share items.

Choose Fabric 359 when: you are reviewing external data shares on an item rather than recipients of a Share.
