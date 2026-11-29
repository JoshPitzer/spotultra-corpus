---
plane: Fabric
spotultra_id: "841"
operation_id: PolicyRules_Replace_Policy_Rules_By_Policy_(beta)
capability: policy-sets/policy-rules/replace-by-policy
method: POST
path: /v1/workspaces/{workspaceId}/policySets/{policySetId}/policyRules/replaceByPolicy?beta=true
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 841 — PolicyRules_Replace_Policy_Rules_By_Policy_(beta)

## Commonly confused with

### Fabric 840 — PolicyRules_Create_Policy_Rule_(beta)

This adds one rule without touching the others.

Choose Fabric 840 when: you want to add a single rule.

### Fabric 805 — PolicyRules_Update_Policy_Rule_(beta)

This edits one rule.

Choose Fabric 805 when: only one rule should change.

### Fabric 842 — Items_UpdatePolicySetDefinition

This overwrites the whole policy set definition.

Choose Fabric 842 when: you deploy the full policy set definition rather than the rules of one policy.
