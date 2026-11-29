---
plane: Fabric
spotultra_id: "749"
operation_id: PolicySets_Get_Active_(beta)
capability: policy-sets/admin-policy-sets/get-active
method: GET
path: /v1/admin/policySets/active?beta=true
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 749 — PolicySets_Get_Active_(beta)

## Use this when

- I'm a Fabric administrator and want to know which policy set governs the whole tenant right now.
- I need to see the rules that are actually in force tenant-wide, not just a policy set's draft contents.
- I'm about to activate a different tenant policy set and want to check what is active first.
- I'm troubleshooting why item creation or workspace settings editing is being restricted across the tenant.
