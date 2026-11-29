---
plane: Fabric
spotultra_id: "837"
operation_id: Activation_Activate
capability: policy-sets/policy-set/activate
method: POST
path: /v1/workspaces/{workspaceId}/policySets/{policySetId}/activate
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 837 — Activation_Activate

## Use this when

- I'm a capacity admin and want a policy set to govern my capacity.
- I want to replace the policy set active on a capacity with a new one.
- I'm rolling out item creation or workspace settings editing rules to a capacity.
- A policy set was deactivated and should apply again.
