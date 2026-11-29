---
plane: Fabric
spotultra_id: "811"
operation_id: PolicySets_Deactivate
capability: policy-sets/admin-policy-sets/deactivate
method: POST
path: /v1/admin/workspaces/{workspaceId}/policySets/{policySetId}/deactivate
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 811 — PolicySets_Deactivate

## 1. Pausing tenant policy during an incident

A tenant policy set is blocking item creation needed for an urgent fix. An admin deactivates it with fabric/811, corrects its rules with fabric/805, and reactivates it with fabric/810.

## 2. Retiring a tenant policy set

An admin confirms the active tenant policy set with fabric/749, deactivates it with fabric/811, and the owning team deletes the item with fabric/741.

## 3. Testing without policy

An admin turns off the tenant policy set with fabric/811 for a controlled test, then turns it back on with fabric/810.
