---
plane: Fabric
spotultra_id: "786"
operation_id: PolicyRules_List_Policy_Rules_(beta)
capability: policy-sets/policy-rules/list
method: GET
path: /v1/workspaces/{workspaceId}/policySets/{policySetId}/policyRules?beta=true
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 786 — PolicyRules_List_Policy_Rules_(beta)

## Use this when

- I want to see every rule in a policy set before activating it.
- I need a rule's ID before reading, updating or deleting it.
- I'm reviewing which conditions a capacity's active policy set enforces.
- I want to verify the rules after deploying a policy set definition.
