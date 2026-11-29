---
plane: Fabric
spotultra_id: "810"
operation_id: PolicySets_Activate
capability: policy-sets/admin-policy-sets/activate
method: POST
path: /v1/admin/workspaces/{workspaceId}/policySets/{policySetId}/activate
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 810 — PolicySets_Activate

## 1. First tenant policy rollout

A governance team creates a policy set with `Tenant` scope using fabric/836, adds rules with fabric/840, and an admin activates it on the tenant with fabric/810. They confirm with fabric/749.

## 2. Replacing the active tenant policy set

An admin prepares a revised policy set, checks the current one with fabric/749, and activates the new one with fabric/810 and `allowReplace=true`.

## 3. Re-enabling after a pause

A tenant policy set was turned off with fabric/811 during an incident. Once resolved, the admin activates it again with fabric/810.
