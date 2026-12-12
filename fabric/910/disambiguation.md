---
plane: Fabric
spotultra_id: "910"
operation_id: Policies_Bulk_Add_(beta)
capability: shares/share/bulk-add
method: POST
path: /v1/workspaces/{workspaceId}/shares/{shareId}/sharePolicies/bulkAdd?beta=true
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 910 — Policies_Bulk_Add_(beta)

## Commonly confused with

### Fabric 912 — Policies_Update_(beta)

fabric/912 changes an existing policy, for example to move its expiration date.

Choose Fabric 912 when: the share already has the policy.

### Fabric 911 — Policies_Bulk_Remove_(beta)

fabric/911 removes policies from a share.

Choose Fabric 911 when: a policy should no longer apply.

### Fabric 905 — Assets_Bulk_Add_(beta)

fabric/905 adds assets (items), not policies.

Choose Fabric 905 when: you want the share to offer more items.

### Fabric 908 — Recipients_Bulk_Add_(beta)

fabric/908 adds recipients, not policies.

Choose Fabric 908 when: you want to offer the share to more people.

### Fabric 846 — Items_UpdateShareDefinition

fabric/846 replaces the whole definition, policies included.

Choose Fabric 846 when: you manage the share as a definition.
