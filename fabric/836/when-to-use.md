---
plane: Fabric
spotultra_id: "836"
operation_id: Items_CreatePolicySet
capability: policy-sets/policy-set/create
method: POST
path: /v1/workspaces/{workspaceId}/policySets
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 836 — Items_CreatePolicySet

## Use this when

- I want to set up a new policy set to govern a capacity or the tenant.
- I have an exported policy set definition and want to create a policy set from it.
- I'm automating governance setup for a new capacity.
- I need a draft policy set to try rules before activating them.
