---
plane: Fabric
spotultra_id: "838"
operation_id: Activation_Deactivate
capability: policy-sets/policy-set/deactivate
method: POST
path: /v1/workspaces/{workspaceId}/policySets/{policySetId}/deactivate
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 838 — Activation_Deactivate

## 1. Pausing a capacity policy

A capacity policy set blocks a needed item type. The capacity admin deactivates it with fabric/838, edits the rule with fabric/805, and reactivates it with fabric/837.

## 2. Retiring a policy set

A team deactivates a policy set with fabric/838, checks with fabric/751 that the capacity reports no active set, and deletes the item with fabric/741.

## 3. Moving to a different policy set

Instead of replacing in place, a capacity admin deactivates the old policy set with fabric/838 and activates the new one with fabric/837.
