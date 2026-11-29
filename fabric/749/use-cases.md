---
plane: Fabric
spotultra_id: "749"
operation_id: PolicySets_Get_Active_(beta)
capability: policy-sets/admin-policy-sets/get-active
method: GET
path: /v1/admin/policySets/active?beta=true
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 749 — PolicySets_Get_Active_(beta)

## 1. Checking tenant governance before a change

Before switching tenant policy, an admin reads the active tenant policy set with fabric/749. They then activate the replacement with fabric/810, passing `allowReplace=true` so it replaces the current one.

## 2. Explaining a blocked item creation

Users report they cannot create certain items. An admin reads the active tenant policy set with fabric/749 and reviews its `ItemCreation` rules and conditions to explain the behaviour.

## 3. Auditing tenant policy

A governance team records the active tenant policy set and its rules each month by calling fabric/749 and storing the `policyRules` list.
