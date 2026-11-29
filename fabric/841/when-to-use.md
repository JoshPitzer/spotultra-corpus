---
plane: Fabric
spotultra_id: "841"
operation_id: PolicyRules_Replace_Policy_Rules_By_Policy_(beta)
capability: policy-sets/policy-rules/replace-by-policy
method: POST
path: /v1/workspaces/{workspaceId}/policySets/{policySetId}/policyRules/replaceByPolicy?beta=true
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 841 — PolicyRules_Replace_Policy_Rules_By_Policy_(beta)

## Use this when

- I keep the rules for a policy as a list and want the policy set to match it exactly.
- I want to rewrite all item creation rules in one call.
- I need to clear out old rules for one policy and set new ones together.
