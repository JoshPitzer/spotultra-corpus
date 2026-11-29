---
plane: Fabric
spotultra_id: "786"
operation_id: PolicyRules_List_Policy_Rules_(beta)
capability: policy-sets/policy-rules/list
method: GET
path: /v1/workspaces/{workspaceId}/policySets/{policySetId}/policyRules?beta=true
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 786 — PolicyRules_List_Policy_Rules_(beta)

## Commonly confused with

### Fabric 787 — PolicyRules_Get_Policy_Rule_(beta)

This returns one rule by ID.

Choose Fabric 787 when: you already know the rule ID.

### Fabric 749 — PolicySets_Get_Active_(beta)

This returns the tenant's active policy set with its rules, for a Fabric administrator.

Choose Fabric 749 when: you want the rules in force tenant-wide.

### Fabric 839 — Items_GetPolicySetDefinition

This exports the whole policy set as definition parts.

Choose Fabric 839 when: you need the content as a definition for export or source control.
