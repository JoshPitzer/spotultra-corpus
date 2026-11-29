---
plane: Fabric
spotultra_id: "846"
operation_id: Items_UpdateShareDefinition
capability: shares/share/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/shares/{shareId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 846 — Items_UpdateShareDefinition

## Commonly confused with

### Fabric 806 — Items_UpdateShare

fabric/806 changes only the share's name, description and sensitivity label.

Choose Fabric 806 when: you only need to rename or relabel the share.

### Fabric 845 — Items_GetShareDefinition

fabric/845 reads the current definition without changing it.

Choose Fabric 845 when: you need to see the current assets, recipients and policies.

### Fabric 844 — Items_CreateShare

fabric/844 creates a new share, optionally with a definition.

Choose Fabric 844 when: the share does not exist yet.

### Fabric 383 — Items_UpdateItemDefinition

fabric/383 replaces any item's definition generically; this operation is the share-specific version.

Choose Fabric 383 when: you are updating the definition of an item of another type.
