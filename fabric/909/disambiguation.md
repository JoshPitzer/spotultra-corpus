---
plane: Fabric
spotultra_id: "909"
operation_id: Recipients_Bulk_Remove_(beta)
capability: shares/share/bulk-remove
method: POST
path: /v1/workspaces/{workspaceId}/shares/{shareId}/recipients/bulkRemove?beta=true
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 909 — Recipients_Bulk_Remove_(beta)

## Commonly confused with

### Fabric 906 — Assets_Bulk_Remove_(beta)

fabric/906 removes assets (items) from a share; this operation removes recipients.

Choose Fabric 906 when: an item should no longer be offered.

### Fabric 911 — Policies_Bulk_Remove_(beta)

fabric/911 removes policies from a share.

Choose Fabric 911 when: you want to remove a policy.

### Fabric 908 — Recipients_Bulk_Add_(beta)

fabric/908 adds recipients.

Choose Fabric 908 when: you want to offer the share to someone.

### Fabric 743 — Items_DeleteShare

fabric/743 deletes the whole share.

Choose Fabric 743 when: no recipient should keep the share.

### Fabric 364 — ExternalDataSharesProvider_RevokeExternalDataShare

fabric/364 revokes an external data share, an older sharing feature separate from Share items.

Choose Fabric 364 when: the access was granted through an external data share.
