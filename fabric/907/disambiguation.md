---
plane: Fabric
spotultra_id: "907"
operation_id: Items_Initialize_Share_(beta)
capability: shares/share/initialize-share
method: POST
path: /v1/workspaces/{workspaceId}/shares/{shareId}/initializeShare?beta=true
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 907 — Items_Initialize_Share_(beta)

## Commonly confused with

### Fabric 844 — Items_CreateShare

fabric/844 creates the Share item itself, optionally with a definition; this operation fills an existing empty share.

Choose Fabric 844 when: the share does not exist yet.

### Fabric 905 — Assets_Bulk_Add_(beta)

fabric/905 adds assets only, and works on a share that already has content.

Choose Fabric 905 when: the share is already initialized and you want to add items.

### Fabric 908 — Recipients_Bulk_Add_(beta)

fabric/908 adds recipients only.

Choose Fabric 908 when: the share is already initialized and you want to add recipients.

### Fabric 846 — Items_UpdateShareDefinition

fabric/846 replaces the share's definition from Base64 parts.

Choose Fabric 846 when: you manage the share as a definition.
