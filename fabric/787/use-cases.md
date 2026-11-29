---
plane: Fabric
spotultra_id: "787"
operation_id: PolicyRules_Get_Policy_Rule_(beta)
capability: policy-sets/policy-rules/get
method: GET
path: /v1/workspaces/{workspaceId}/policySets/{policySetId}/policyRules/{policyRuleId}?beta=true
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 787 — PolicyRules_Get_Policy_Rule_(beta)

## 1. Reading before editing

A developer reads a rule with fabric/787, prepares the new conditions, and applies them with fabric/805.

## 2. Tracing a change

A governance lead reads a rule with fabric/787 to see `modifiedByUser` and `lastModifiedDateTime` after an unexpected policy change.

## 3. Confirming a new rule

After creating a rule with fabric/840, a script reads it back with fabric/787 using the returned ID.
