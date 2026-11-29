---
plane: Fabric
spotultra_id: "784"
operation_id: Items_ListPolicySets
capability: policy-sets/policy-set/list
method: GET
path: /v1/workspaces/{workspaceId}/policySets
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 784 — Items_ListPolicySets

## Use this when

- I want to see which policy sets exist in a workspace.
- I need a policy set's ID before reading, editing or activating it.
- I want to check each policy set's scope type and whether it is active.
- I only want the policy sets in one folder of the workspace.
