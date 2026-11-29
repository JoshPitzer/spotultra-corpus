---
plane: Fabric
spotultra_id: "784"
operation_id: Items_ListPolicySets
capability: policy-sets/policy-set/list
method: GET
path: /v1/workspaces/{workspaceId}/policySets
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 784 — Items_ListPolicySets

## Commonly confused with

### Fabric 785 — Items_GetPolicySet

This reads one policy set by ID rather than listing them.

Choose Fabric 785 when: you already know the policy set ID.

### Fabric 749 — PolicySets_Get_Active_(beta)

This returns only the policy set active on the tenant, with its rules, for a Fabric administrator.

Choose Fabric 749 when: you want what is in force tenant-wide.

### Fabric 343 — Items_ListItems

Items_ListItems lists items of any type in a workspace.

Choose Fabric 343 when: you need items of several types, not only policy sets.
