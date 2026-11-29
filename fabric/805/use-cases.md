---
plane: Fabric
spotultra_id: "805"
operation_id: PolicyRules_Update_Policy_Rule_(beta)
capability: policy-sets/policy-rules/update
method: PATCH
path: /v1/workspaces/{workspaceId}/policySets/{policySetId}/policyRules/{policyRuleId}?beta=true
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 805 — PolicyRules_Update_Policy_Rule_(beta)

## 1. Allowing another item type

A developer reads the rule with fabric/787, adds the item type to the condition's values, and sends the full new `conditions` list with fabric/805.

## 2. Fixing a rule during an incident

A capacity admin deactivates the policy set with fabric/838, corrects the rule with fabric/805, and reactivates it with fabric/837.

## 3. Renaming rules

A team lists rules with fabric/786 and updates each `displayName` with fabric/805.
