---
plane: Fabric
spotultra_id: "912"
operation_id: Policies_Update_(beta)
capability: shares/share/update
method: POST
path: /v1/workspaces/{workspaceId}/shares/{shareId}/sharePolicies/{sharePolicyId}/update?beta=true
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 912 — Policies_Update_(beta)

## Commonly confused with

### Fabric 910 — Policies_Bulk_Add_(beta)

fabric/910 adds new policies.

Choose Fabric 910 when: the share has no policy of that type yet.

### Fabric 911 — Policies_Bulk_Remove_(beta)

fabric/911 removes policies.

Choose Fabric 911 when: the policy should no longer apply.

### Fabric 806 — Items_UpdateShare

fabric/806 changes the share's name, description and sensitivity label, not its policies.

Choose Fabric 806 when: you want to rename or relabel the share.

### Fabric 846 — Items_UpdateShareDefinition

fabric/846 replaces the whole share definition, policies included.

Choose Fabric 846 when: you manage the share as a definition.

### Fabric 805 — PolicyRules_Update_Policy_Rule_(beta)

fabric/805 updates a rule in a PolicySet item, a separate governance feature.

Choose Fabric 805 when: you are working with a policy set, not a share.
