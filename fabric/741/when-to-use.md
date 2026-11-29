---
plane: Fabric
spotultra_id: "741"
operation_id: Items_DeletePolicySet
capability: policy-sets/policy-set/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/policySets/{policySetId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 741 — Items_DeletePolicySet

## Use this when

- A policy set is no longer used and I want to remove it from the workspace.
- I created a policy set by mistake or for a test and want to clean it up.
- I'm retiring a policy set after deactivating it.
