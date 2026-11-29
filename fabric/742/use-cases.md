---
plane: Fabric
spotultra_id: "742"
operation_id: PolicyRules_Delete_Policy_Rule_(beta)
capability: policy-sets/policy-rules/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/policySets/{policySetId}/policyRules/{policyRuleId}?beta=true
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 742 — PolicyRules_Delete_Policy_Rule_(beta)

## 1. Removing an obsolete rule

A governance lead lists rules with fabric/786, finds one that no longer applies, and deletes it with fabric/742.

## 2. Undoing a mistaken rule

A developer creates a rule with fabric/840 and notices a wrong condition; they delete it with fabric/742 and create a corrected one.

## 3. Trimming a policy

A capacity admin reviews the active policy set's rules with fabric/751 and fabric/786 and deletes the overly broad rule with fabric/742.
