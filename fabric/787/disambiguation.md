---
plane: Fabric
spotultra_id: "787"
operation_id: PolicyRules_Get_Policy_Rule_(beta)
capability: policy-sets/policy-rules/get
method: GET
path: /v1/workspaces/{workspaceId}/policySets/{policySetId}/policyRules/{policyRuleId}?beta=true
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 787 — PolicyRules_Get_Policy_Rule_(beta)

## Commonly confused with

### Fabric 786 — PolicyRules_List_Policy_Rules_(beta)

This lists all rules in the policy set.

Choose Fabric 786 when: you don't know the rule ID or need every rule.

### Fabric 785 — Items_GetPolicySet

This reads the policy set item's properties, not a rule.

Choose Fabric 785 when: you need the policy set's name, scope or status.

### Fabric 805 — PolicyRules_Update_Policy_Rule_(beta)

This changes the rule instead of reading it.

Choose Fabric 805 when: the rule should be edited.
