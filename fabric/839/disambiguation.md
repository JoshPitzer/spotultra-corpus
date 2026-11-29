---
plane: Fabric
spotultra_id: "839"
operation_id: Items_GetPolicySetDefinition
capability: policy-sets/policy-set/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/policySets/{policySetId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 839 — Items_GetPolicySetDefinition

## Commonly confused with

### Fabric 785 — Items_GetPolicySet

This returns item properties such as name, scope and status rather than the definition.

Choose Fabric 785 when: you need metadata, not content.

### Fabric 786 — PolicyRules_List_Policy_Rules_(beta)

This lists the policy rules as API objects rather than definition parts.

Choose Fabric 786 when: you want the rules in a readable list.

### Fabric 365 — Items_GetItemDefinition

Items_GetItemDefinition is the generic definition read for any item type.

Choose Fabric 365 when: you are writing generic item code.
