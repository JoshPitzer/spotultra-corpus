---
plane: Fabric
spotultra_id: "751"
operation_id: Activation_GetActiveForCapacity
capability: policy-sets/policy-set/get-active-for-capacity
method: GET
path: /v1/capacities/{capacityId}/policySets/active
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 751 — Activation_GetActiveForCapacity

## 1. Explaining a restriction

Users on a capacity cannot create an item type. The capacity admin calls fabric/751 to find the active policy set, then reads its rules with fabric/786.

## 2. Checking before replacement

Before activating a new policy set with fabric/837, a capacity admin checks the current one with fabric/751 to decide whether `allowReplace` is needed.

## 3. Verifying deactivation

After deactivating with fabric/838, the admin calls fabric/751 and expects `ActivePolicySetNotFoundForCapacity`.
