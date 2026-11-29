---
plane: Fabric
spotultra_id: "751"
operation_id: Activation_GetActiveForCapacity
capability: policy-sets/policy-set/get-active-for-capacity
method: GET
path: /v1/capacities/{capacityId}/policySets/active
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 751 — Activation_GetActiveForCapacity

## Use this when

- I'm a capacity admin and want to know which policy set governs my capacity.
- I want to check whether any policy set is active before activating a new one.
- I'm troubleshooting why item creation is restricted on a capacity.
- I need the policy set's workspace and ID to read its rules.
