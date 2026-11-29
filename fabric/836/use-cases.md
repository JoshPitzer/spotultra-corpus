---
plane: Fabric
spotultra_id: "836"
operation_id: Items_CreatePolicySet
capability: policy-sets/policy-set/create
method: POST
path: /v1/workspaces/{workspaceId}/policySets
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 836 — Items_CreatePolicySet

## 1. Governing a new capacity

A team creates a policy set with `Capacity` scope using fabric/836, adds rules with fabric/840, and a capacity admin activates it with fabric/837.

## 2. Copying a policy set between workspaces

A team exports a policy set's definition with fabric/839 and creates a copy in another workspace by passing that `definition` to fabric/836.

## 3. Preparing a tenant policy

A governance team creates a policy set with `Tenant` scope using fabric/836, fills its rules with fabric/841, and a Fabric administrator activates it with fabric/810.
