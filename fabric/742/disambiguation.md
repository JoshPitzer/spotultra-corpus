---
plane: Fabric
spotultra_id: "742"
operation_id: PolicyRules_Delete_Policy_Rule_(beta)
capability: policy-sets/policy-rules/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/policySets/{policySetId}/policyRules/{policyRuleId}?beta=true
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 742 — PolicyRules_Delete_Policy_Rule_(beta)

## Commonly confused with

### Fabric 741 — Items_DeletePolicySet

This deletes the whole policy set.

Choose Fabric 741 when: the policy set itself should go.

### Fabric 841 — PolicyRules_Replace_Policy_Rules_By_Policy_(beta)

This replaces all rules of one policy; passing the rules to keep also drops the others.

Choose Fabric 841 when: several rules of one policy should change at once.

### Fabric 838 — Activation_Deactivate

Deactivation stops the whole policy set applying but keeps its rules.

Choose Fabric 838 when: you want to pause enforcement rather than remove a rule.
