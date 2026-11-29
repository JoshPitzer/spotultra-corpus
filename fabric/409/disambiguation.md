---
plane: Fabric
spotultra_id: "409"
operation_id: Items_UpdateKQLQuerysetDefinition
capability: kql/kql-queryset/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/kqlQuerysets/{kqlQuerysetId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 409 — Items_UpdateKQLQuerysetDefinition

## Commonly confused with

### Fabric 403 — Items_ListKQLQuerysets

This operation returns every KQL queryset in a workspace with their top-level listed properties, requiring only a viewer workspace role, rather than changing one item's saved query content.

Choose Fabric 403 when: the goal is to discover which KQL querysets exist in a workspace, with nothing being changed.
Choose this operation when: an existing KQL queryset's underlying saved query content needs to be replaced.

### Fabric 404 — Items_CreateKQLQueryset

This operation adds a brand-new KQL queryset to a workspace, requiring a contributor workspace role, rather than replacing an existing item's content.

Choose Fabric 404 when: the KQL queryset doesn't exist yet and needs to be created, whether empty or with an initial definition.
Choose this operation when: the KQL queryset already exists and its definition content needs to be replaced.

### Fabric 405 — Items_DeleteKQLQueryset

This operation removes one specific KQL queryset entirely, requiring write permissions on that item, rather than replacing its saved query content.

Choose Fabric 405 when: the KQL queryset itself should be removed from the workspace.
Choose this operation when: the KQL queryset should stay but its underlying saved query content needs to be replaced.

### Fabric 406 — Items_GetKQLQueryset

This operation only reads a KQL queryset's top-level listed properties, requiring just read permissions, rather than replacing its definition content.

Choose Fabric 406 when: the goal is only to read the KQL queryset's current properties, with nothing changed.
Choose this operation when: the KQL queryset's underlying saved query content needs to be replaced.

### Fabric 407 — Items_UpdateKQLQueryset

This operation changes only a KQL queryset's display name or description, requiring read and write permissions on that item, rather than replacing its saved query content.

Choose Fabric 407 when: only the KQL queryset's display name or description needs to change; its saved query content stays as is.
Choose this operation when: the KQL queryset's underlying saved query content needs to be replaced.

### Fabric 408 — Items_GetKQLQuerysetDefinition

This operation only reads the full definition payload of one specific KQL queryset, requiring read and write permissions on that item, rather than replacing it.

Choose Fabric 408 when: the goal is to read the KQL queryset's current definition content, with nothing changed.
Choose this operation when: the KQL queryset's underlying saved query content needs to be replaced.
