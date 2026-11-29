---
plane: Fabric
spotultra_id: "751"
operation_id: Activation_GetActiveForCapacity
capability: policy-sets/policy-set/get-active-for-capacity
method: GET
path: /v1/capacities/{capacityId}/policySets/active
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 751 — Activation_GetActiveForCapacity

## Commonly confused with

### Fabric 749 — PolicySets_Get_Active_(beta)

This returns the policy set active on the tenant, with its rules, for a Fabric administrator (Beta).

Choose Fabric 749 when: you need the tenant-wide policy.

### Fabric 785 — Items_GetPolicySet

This reads a known policy set item, active or not.

Choose Fabric 785 when: you already know the policy set's workspace and ID.

### Fabric 837 — Activation_Activate

This activates a policy set on a capacity rather than reading what is active.

Choose Fabric 837 when: you want to change what is active.
