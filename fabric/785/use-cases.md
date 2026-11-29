---
plane: Fabric
spotultra_id: "785"
operation_id: Items_GetPolicySet
capability: policy-sets/policy-set/get
method: GET
path: /v1/workspaces/{workspaceId}/policySets/{policySetId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 785 — Items_GetPolicySet

## 1. Checking scope before activation

Before activating, a team reads the policy set with fabric/785 to confirm `properties.scope.type` is `Capacity`, then activates it with fabric/837.

## 2. Confirming status after a change

After an admin activates a tenant policy set with fabric/810, the owner reads it with fabric/785 and checks `properties.status`.

## 3. Reading before renaming

A developer reads a policy set with fabric/785 to see its current name and description, then changes them with fabric/804.
