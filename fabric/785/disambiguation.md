---
plane: Fabric
spotultra_id: "785"
operation_id: Items_GetPolicySet
capability: policy-sets/policy-set/get
method: GET
path: /v1/workspaces/{workspaceId}/policySets/{policySetId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 785 — Items_GetPolicySet

## Commonly confused with

### Fabric 784 — Items_ListPolicySets

This lists all policy sets in the workspace.

Choose Fabric 784 when: you don't know the policy set ID yet.

### Fabric 839 — Items_GetPolicySetDefinition

This returns the policy set's definition rather than its item properties.

Choose Fabric 839 when: you need the definition content, for example to export it.

### Fabric 786 — PolicyRules_List_Policy_Rules_(beta)

This lists the rules inside the policy set.

Choose Fabric 786 when: you need the rules rather than the item properties.

### Fabric 751 — Activation_GetActiveForCapacity

This returns the policy set active on a capacity, for a capacity admin.

Choose Fabric 751 when: you start from a capacity rather than a known policy set.
