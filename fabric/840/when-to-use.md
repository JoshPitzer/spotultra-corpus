---
plane: Fabric
spotultra_id: "840"
operation_id: PolicyRules_Create_Policy_Rule_(beta)
capability: policy-sets/policy-rules/create
method: POST
path: /v1/workspaces/{workspaceId}/policySets/{policySetId}/policyRules?beta=true
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 840 — PolicyRules_Create_Policy_Rule_(beta)

## Use this when

- I want to add a rule to a policy set, for example to limit which item types can be created.
- I'm building a new policy set rule by rule.
- I need to add one more condition-based rule without touching the other rules.
