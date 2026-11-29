---
plane: Fabric
spotultra_id: "804"
operation_id: Items_UpdatePolicySet
capability: policy-sets/policy-set/update
method: PATCH
path: /v1/workspaces/{workspaceId}/policySets/{policySetId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 804 — Items_UpdatePolicySet

## Commonly confused with

### Fabric 842 — Items_UpdatePolicySetDefinition

This replaces the policy set's definition, not just its name and description.

Choose Fabric 842 when: the policy content should change.

### Fabric 805 — PolicyRules_Update_Policy_Rule_(beta)

This updates one policy rule inside the policy set.

Choose Fabric 805 when: a rule's name, description or conditions should change.

### Fabric 351 — Items_UpdateItem

Items_UpdateItem is the generic item update for any item type.

Choose Fabric 351 when: you are writing generic item code.
