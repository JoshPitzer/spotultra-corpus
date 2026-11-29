---
plane: Fabric
spotultra_id: "839"
operation_id: Items_GetPolicySetDefinition
capability: policy-sets/policy-set/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/policySets/{policySetId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 839 — Items_GetPolicySetDefinition

## Use this when

- I want to export a policy set's content to source control.
- I need to copy a policy set into another workspace.
- I want to back up a policy set before overwriting its definition.
