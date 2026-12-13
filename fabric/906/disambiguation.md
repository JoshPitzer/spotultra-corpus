---
plane: Fabric
spotultra_id: "906"
operation_id: Assets_Bulk_Remove_(beta)
capability: shares/share/bulk-remove
method: POST
path: /v1/workspaces/{workspaceId}/shares/{shareId}/assets/bulkRemove?beta=true
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 906 — Assets_Bulk_Remove_(beta)

## Commonly confused with

### Fabric 909 — Recipients_Bulk_Remove_(beta)

fabric/909 removes recipients from a share; this operation removes assets (items).

Choose Fabric 909 when: you want to stop offering the share to someone.

### Fabric 911 — Policies_Bulk_Remove_(beta)

fabric/911 removes policies from a share.

Choose Fabric 911 when: you want to remove a policy rather than items.

### Fabric 905 — Assets_Bulk_Add_(beta)

fabric/905 adds assets to a share.

Choose Fabric 905 when: you want to offer more items.

### Fabric 743 — Items_DeleteShare

fabric/743 deletes the whole Share item.

Choose Fabric 743 when: the share should no longer exist at all.

### Fabric 364 — ExternalDataSharesProvider_RevokeExternalDataShare

fabric/364 revokes an external data share on an item, an older sharing feature separate from Share items.

Choose Fabric 364 when: the sharing was done through an external data share.
