---
plane: Fabric
spotultra_id: "805"
operation_id: PolicyRules_Update_Policy_Rule_(beta)
capability: policy-sets/policy-rules/update
method: PATCH
path: /v1/workspaces/{workspaceId}/policySets/{policySetId}/policyRules/{policyRuleId}?beta=true
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 805 — PolicyRules_Update_Policy_Rule_(beta)

## Use this when

- I want to change a rule's conditions, for example to allow another item type.
- I need to rename or redescribe a policy rule.
- A rule is too strict and I want to adjust it without deleting it.
