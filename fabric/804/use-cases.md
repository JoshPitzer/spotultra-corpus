---
plane: Fabric
spotultra_id: "804"
operation_id: Items_UpdatePolicySet
capability: policy-sets/policy-set/update
method: PATCH
path: /v1/workspaces/{workspaceId}/policySets/{policySetId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 804 — Items_UpdatePolicySet

## 1. Renaming after a reorganization

A team reads a policy set with fabric/785 and renames it with fabric/804 to match a new naming convention.

## 2. Documenting a policy set

After adding rules with fabric/840, the owner updates the description with fabric/804 to summarize what the rules enforce.

## 3. Bulk naming cleanup

A script lists policy sets with fabric/784 and updates each display name with fabric/804.
