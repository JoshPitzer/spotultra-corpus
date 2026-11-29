---
plane: Fabric
spotultra_id: "785"
operation_id: Items_GetPolicySet
capability: policy-sets/policy-set/get
method: GET
path: /v1/workspaces/{workspaceId}/policySets/{policySetId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 785 — Items_GetPolicySet

## Use this when

- I know a policy set's ID and want its name, scope and status.
- I want to check whether a policy set is active before changing it.
- I need to confirm a policy set's scope type is `Tenant` or `Capacity` before activating it.
