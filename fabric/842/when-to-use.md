---
plane: Fabric
spotultra_id: "842"
operation_id: Items_UpdatePolicySetDefinition
capability: policy-sets/policy-set/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/policySets/{policySetId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 842 — Items_UpdatePolicySetDefinition

## Use this when

- I keep policy sets in source control and want to deploy a new version.
- I want to restore a policy set from a saved definition.
- I need to replace a policy set's whole content in one call.
