---
plane: Fabric
spotultra_id: "749"
operation_id: PolicySets_Get_Active_(beta)
capability: policy-sets/admin-policy-sets/get-active
method: GET
path: /v1/admin/policySets/active?beta=true
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 749 — PolicySets_Get_Active_(beta)

## Commonly confused with

### Fabric 751 — Activation_GetActiveForCapacity

This returns the active policy set on one capacity, for a capacity administrator, and does not include the rules; the admin call covers the tenant scope and includes the rules.

Choose Fabric 751 when: you need the policy set active on a specific capacity.

### Fabric 785 — Items_GetPolicySet

This reads any policy set item by workspace and ID, whether or not it is active.

Choose Fabric 785 when: you know the policy set and want its item properties, active or not.

### Fabric 786 — PolicyRules_List_Policy_Rules_(beta)

This lists the rules of a named policy set rather than the one active on the tenant.

Choose Fabric 786 when: you want the rules of a specific policy set, active or not.
