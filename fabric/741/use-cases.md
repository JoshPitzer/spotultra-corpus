---
plane: Fabric
spotultra_id: "741"
operation_id: Items_DeletePolicySet
capability: policy-sets/policy-set/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/policySets/{policySetId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 741 — Items_DeletePolicySet

## 1. Retiring a capacity policy set

A team deactivates a policy set from its capacity with fabric/838, confirms the capacity no longer reports it with fabric/751, and deletes the item with fabric/741.

## 2. Cleaning up test policy sets

A developer lists policy sets in a sandbox workspace with fabric/784 and deletes the test ones with fabric/741.

## 3. Removing a superseded tenant policy set

After an admin replaced the tenant policy set with fabric/810 and `allowReplace=true`, the old policy set is deleted with fabric/741.
