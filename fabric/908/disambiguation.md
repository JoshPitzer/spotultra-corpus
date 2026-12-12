---
plane: Fabric
spotultra_id: "908"
operation_id: Recipients_Bulk_Add_(beta)
capability: shares/share/bulk-add
method: POST
path: /v1/workspaces/{workspaceId}/shares/{shareId}/recipients/bulkAdd?beta=true
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 908 — Recipients_Bulk_Add_(beta)

## Commonly confused with

### Fabric 905 — Assets_Bulk_Add_(beta)

fabric/905 adds assets (items) to a share; this operation adds recipients.

Choose Fabric 905 when: you want the share to offer more items.

### Fabric 910 — Policies_Bulk_Add_(beta)

fabric/910 adds policies, such as an expiration.

Choose Fabric 910 when: you want to add a policy rather than recipients.

### Fabric 909 — Recipients_Bulk_Remove_(beta)

fabric/909 withdraws recipients from a share.

Choose Fabric 909 when: someone should no longer receive the share.

### Fabric 907 — Items_Initialize_Share_(beta)

fabric/907 sets the first assets and recipients of an empty share in one call.

Choose Fabric 907 when: the share has no content yet.

### Fabric 360 — ExternalDataSharesProvider_CreateExternalDataShare

fabric/360 creates an external data share for a recipient on an item, an older sharing feature separate from Share items.

Choose Fabric 360 when: you are sharing through external data shares.
