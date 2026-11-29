---
plane: Fabric
spotultra_id: "742"
operation_id: PolicyRules_Delete_Policy_Rule_(beta)
capability: policy-sets/policy-rules/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/policySets/{policySetId}/policyRules/{policyRuleId}?beta=true
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 742 — PolicyRules_Delete_Policy_Rule_(beta)

## Use this when

- A policy rule is no longer needed and I want to remove it.
- A rule is blocking work and should go, while the rest of the policy set stays.
- I added a rule by mistake.
