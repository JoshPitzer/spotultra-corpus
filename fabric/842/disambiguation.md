---
plane: Fabric
spotultra_id: "842"
operation_id: Items_UpdatePolicySetDefinition
capability: policy-sets/policy-set/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/policySets/{policySetId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 842 — Items_UpdatePolicySetDefinition

## Commonly confused with

### Fabric 804 — Items_UpdatePolicySet

This only changes the display name and description.

Choose Fabric 804 when: only the name or description should change.

### Fabric 841 — PolicyRules_Replace_Policy_Rules_By_Policy_(beta)

This replaces the rules of one policy through the rules API rather than the whole definition.

Choose Fabric 841 when: only the rules of one policy should be replaced.

### Fabric 383 — Items_UpdateItemDefinition

Items_UpdateItemDefinition is the generic definition update for any item type.

Choose Fabric 383 when: you are writing generic item code.
