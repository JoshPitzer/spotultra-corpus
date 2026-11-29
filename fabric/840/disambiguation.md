---
plane: Fabric
spotultra_id: "840"
operation_id: PolicyRules_Create_Policy_Rule_(beta)
capability: policy-sets/policy-rules/create
method: POST
path: /v1/workspaces/{workspaceId}/policySets/{policySetId}/policyRules?beta=true
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 840 — PolicyRules_Create_Policy_Rule_(beta)

## Commonly confused with

### Fabric 841 — PolicyRules_Replace_Policy_Rules_By_Policy_(beta)

This replaces all rules of one policy at once instead of adding one rule.

Choose Fabric 841 when: you have the full rule list for a policy and want it to be exactly that.

### Fabric 805 — PolicyRules_Update_Policy_Rule_(beta)

This changes an existing rule.

Choose Fabric 805 when: the rule already exists.

### Fabric 836 — Items_CreatePolicySet

This creates the policy set itself.

Choose Fabric 836 when: there is no policy set yet.
