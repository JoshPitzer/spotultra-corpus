---
plane: Fabric
spotultra_id: "837"
operation_id: Activation_Activate
capability: policy-sets/policy-set/activate
method: POST
path: /v1/workspaces/{workspaceId}/policySets/{policySetId}/activate
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 837 — Activation_Activate

## 1. Applying a policy to a capacity

A team creates a `Capacity` policy set with fabric/836 and adds rules with fabric/840. The capacity admin activates it with fabric/837 using `scopeType` `Capacity` and the capacity ID, then confirms with fabric/751.

## 2. Replacing a capacity policy

A capacity admin sees the current active set with fabric/751 and activates a revised one with fabric/837 and `allowReplace=true`.

## 3. Reactivating after a fix

A policy set deactivated with fabric/838 is corrected with fabric/805 and turned back on with fabric/837.
