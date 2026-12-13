---
plane: Fabric
spotultra_id: "911"
operation_id: Policies_Bulk_Remove_(beta)
capability: shares/share/bulk-remove
method: POST
path: /v1/workspaces/{workspaceId}/shares/{shareId}/sharePolicies/bulkRemove?beta=true
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 911 — Policies_Bulk_Remove_(beta)

## Commonly confused with

### Fabric 912 — Policies_Update_(beta)

fabric/912 changes a policy instead of removing it.

Choose Fabric 912 when: you want to keep the policy with a new date.

### Fabric 910 — Policies_Bulk_Add_(beta)

fabric/910 adds policies.

Choose Fabric 910 when: you want to add a policy.

### Fabric 906 — Assets_Bulk_Remove_(beta)

fabric/906 removes assets (items), not policies.

Choose Fabric 906 when: an item should no longer be offered.

### Fabric 909 — Recipients_Bulk_Remove_(beta)

fabric/909 removes recipients, not policies.

Choose Fabric 909 when: someone should no longer receive the share.
