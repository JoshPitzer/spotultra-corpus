---
plane: Fabric
spotultra_id: "784"
operation_id: Items_ListPolicySets
capability: policy-sets/policy-set/list
method: GET
path: /v1/workspaces/{workspaceId}/policySets
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 784 — Items_ListPolicySets

## 1. Finding a policy set to activate

A capacity admin lists policy sets in the governance workspace with fabric/784, picks the one with `Capacity` scope, and activates it with fabric/837.

## 2. Reviewing status of all policy sets

A governance lead lists policy sets with fabric/784 and reports which are `Active` and which are `Inactive` from `properties.status`.

## 3. Listing one folder

A team keeps drafts in a folder. They call fabric/784 with `rootFolderId` and `recursive=false` to list only that folder, then delete obsolete drafts with fabric/741.
