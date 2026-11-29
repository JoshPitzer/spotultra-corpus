---
plane: Fabric
spotultra_id: "845"
operation_id: Items_GetShareDefinition
capability: shares/share/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/shares/{shareId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 845 — Items_GetShareDefinition

## Commonly confused with

### Fabric 789 — Items_GetShare

fabric/789 returns the share item with its runtime state (invitation URL, status, version), which the definition leaves out.

Choose Fabric 789 when: you need the invitation URL or whether the share is active.

### Fabric 846 — Items_UpdateShareDefinition

fabric/846 writes a new definition to the share; this operation reads it.

Choose Fabric 846 when: you need to change the share's assets, recipients or policies.

### Fabric 365 — Items_GetItemDefinition

fabric/365 gets the definition of any item generically; this operation is the share-specific version.

Choose Fabric 365 when: you are reading the definition of an item of another type.
