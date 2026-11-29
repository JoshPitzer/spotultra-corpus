---
plane: Fabric
spotultra_id: "836"
operation_id: Items_CreatePolicySet
capability: policy-sets/policy-set/create
method: POST
path: /v1/workspaces/{workspaceId}/policySets
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 836 — Items_CreatePolicySet

## Commonly confused with

### Fabric 840 — PolicyRules_Create_Policy_Rule_(beta)

This adds a rule to an existing policy set rather than creating the policy set.

Choose Fabric 840 when: the policy set already exists.

### Fabric 842 — Items_UpdatePolicySetDefinition

This replaces the definition of an existing policy set.

Choose Fabric 842 when: the policy set exists and its content should be overwritten.

### Fabric 344 — Items_CreateItem

Items_CreateItem is the generic item create for any item type.

Choose Fabric 344 when: you are writing generic item code.
