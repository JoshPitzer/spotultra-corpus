---
plane: Fabric
spotultra_id: "805"
operation_id: PolicyRules_Update_Policy_Rule_(beta)
capability: policy-sets/policy-rules/update
method: PATCH
path: /v1/workspaces/{workspaceId}/policySets/{policySetId}/policyRules/{policyRuleId}?beta=true
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 805 — PolicyRules_Update_Policy_Rule_(beta)

## Commonly confused with

### Fabric 841 — PolicyRules_Replace_Policy_Rules_By_Policy_(beta)

This replaces all rules of a policy instead of editing one rule.

Choose Fabric 841 when: many rules of one policy should change together.

### Fabric 840 — PolicyRules_Create_Policy_Rule_(beta)

This adds a new rule.

Choose Fabric 840 when: the rule doesn't exist yet.

### Fabric 804 — Items_UpdatePolicySet

This renames the policy set, not a rule.

Choose Fabric 804 when: the policy set's own name or description should change.
