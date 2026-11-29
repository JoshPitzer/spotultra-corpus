---
plane: Fabric
spotultra_id: "838"
operation_id: Activation_Deactivate
capability: policy-sets/policy-set/deactivate
method: POST
path: /v1/workspaces/{workspaceId}/policySets/{policySetId}/deactivate
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 838 — Activation_Deactivate

## Use this when

- I'm a capacity admin and need a policy set to stop applying to my capacity.
- A capacity policy is blocking work and must be switched off while it is fixed.
- I want to retire a policy set before deleting it.
