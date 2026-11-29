---
plane: Fabric
spotultra_id: "408"
operation_id: Items_GetKQLQuerysetDefinition
capability: kql/kql-queryset/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/kqlQuerysets/{kqlQuerysetId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 408 — Items_GetKQLQuerysetDefinition

## Commonly confused with

### Fabric 403 — Items_ListKQLQuerysets

This operation returns every KQL queryset in a workspace with their top-level listed properties, requiring only a viewer workspace role, rather than one item's full definition content.

Choose Fabric 403 when: the goal is to discover which KQL querysets exist in a workspace, not to read one item's saved query content.
Choose this operation when: the KQL queryset's id is already known and its full internal definition content is needed.

### Fabric 404 — Items_CreateKQLQueryset

This operation adds a brand-new KQL queryset to a workspace, requiring a contributor workspace role, rather than reading an existing item's definition.

Choose Fabric 404 when: the KQL queryset doesn't exist yet and needs to be created.
Choose this operation when: the KQL queryset already exists and its full definition content needs to be read.

### Fabric 405 — Items_DeleteKQLQueryset

This operation removes one specific KQL queryset entirely, requiring write permissions on that item, rather than reading its definition content.

Choose Fabric 405 when: the goal is to remove the KQL queryset from the workspace.
Choose this operation when: the goal is to read the KQL queryset's saved query content, with the item left in place.

### Fabric 406 — Items_GetKQLQueryset

This operation returns only a KQL queryset's top-level listed properties — display name, description, folder, tags, sensitivity label — requiring just read permissions, rather than its full definition content.

Choose Fabric 406 when: the goal is the KQL queryset's standard properties, not its saved query tabs and data source configuration.
Choose this operation when: the goal is the KQL queryset's full internal definition content, not just its listed properties.

### Fabric 407 — Items_UpdateKQLQueryset

This operation changes a KQL queryset's display name or description, requiring read and write permissions on that item, rather than reading its full definition content.

Choose Fabric 407 when: the KQL queryset's display name or description needs to change.
Choose this operation when: the goal is to read the KQL queryset's full definition content; nothing about the item is changed.

### Fabric 409 — Items_UpdateKQLQuerysetDefinition

This operation overwrites the full definition payload of one specific KQL queryset, requiring read and write permissions on that item, rather than reading it.

Choose Fabric 409 when: the KQL queryset's underlying saved query content needs to be replaced.
Choose this operation when: the goal is only to read the KQL queryset's current definition content, with nothing changed.
