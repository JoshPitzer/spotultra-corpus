---
plane: Fabric
spotultra_id: "741"
operation_id: Items_DeletePolicySet
capability: policy-sets/policy-set/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/policySets/{policySetId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 741 — Items_DeletePolicySet

## Commonly confused with

### Fabric 838 — Activation_Deactivate

Deactivation stops a policy set applying on a scope but keeps the item.

Choose Fabric 838 when: the policy set should stop applying but be kept for later.

### Fabric 742 — PolicyRules_Delete_Policy_Rule_(beta)

This deletes a single policy rule inside the policy set, not the policy set.

Choose Fabric 742 when: only one rule should go.

### Fabric 348 — Items_DeleteItem

Items_DeleteItem is the generic item delete for any item type.

Choose Fabric 348 when: you are writing generic item code rather than policy-set-specific code.
