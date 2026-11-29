---
plane: Fabric
spotultra_id: "786"
operation_id: PolicyRules_List_Policy_Rules_(beta)
capability: policy-sets/policy-rules/list
method: GET
path: /v1/workspaces/{workspaceId}/policySets/{policySetId}/policyRules?beta=true
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 786 — PolicyRules_List_Policy_Rules_(beta)

## 1. Reviewing a capacity's rules

A capacity admin finds the active policy set with fabric/751, then lists its rules with fabric/786 to see what item creation is allowed.

## 2. Finding a rule to change

A developer lists rules with fabric/786, picks the rule to edit, and updates its conditions with fabric/805.

## 3. Verifying a deployment

After overwriting a policy set definition with fabric/842, a pipeline lists the rules with fabric/786 and compares them with the expected set.
