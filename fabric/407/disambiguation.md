---
plane: Fabric
spotultra_id: "407"
operation_id: Items_UpdateKQLQueryset
capability: kql/kql-queryset/update
method: PATCH
path: /v1/workspaces/{workspaceId}/kqlQuerysets/{kqlQuerysetId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 407 — Items_UpdateKQLQueryset

## Commonly confused with

### Fabric 403 — Items_ListKQLQuerysets

This operation returns every KQL queryset in a workspace, requiring only a viewer workspace role, rather than changing one item's properties.

Choose Fabric 403 when: the goal is only to see which KQL querysets exist in a workspace, with nothing being changed.
Choose this operation when: an existing KQL queryset's display name or description needs to change.

### Fabric 404 — Items_CreateKQLQueryset

This operation adds a brand-new KQL queryset to a workspace, requiring a contributor workspace role, rather than modifying an existing one.

Choose Fabric 404 when: the KQL queryset doesn't exist yet and needs to be created.
Choose this operation when: the KQL queryset already exists and its display name or description needs to change.

### Fabric 405 — Items_DeleteKQLQueryset

This operation removes one specific KQL queryset entirely, requiring write permissions on that item, rather than changing its display name or description.

Choose Fabric 405 when: the KQL queryset itself should be removed from the workspace.
Choose this operation when: the KQL queryset should stay but its display name or description needs to change.

### Fabric 406 — Items_GetKQLQueryset

This operation only reads a KQL queryset's properties, requiring just read permissions, rather than changing them.

Choose Fabric 406 when: the goal is only to read the KQL queryset's current properties, with nothing changed.
Choose this operation when: the KQL queryset's display name or description needs to change.

### Fabric 408 — Items_GetKQLQuerysetDefinition

This operation retrieves the full definition payload — the saved query tabs and data source configuration — of one specific KQL queryset, rather than changing its display name or description.

Choose Fabric 408 when: the goal is to read the KQL queryset's full definition content, not change its metadata.
Choose this operation when: the KQL queryset's display name or description needs to change; the saved query content itself is untouched.

### Fabric 409 — Items_UpdateKQLQuerysetDefinition

This operation overwrites the full definition payload — the saved query tabs and data source configuration — of one specific KQL queryset, rather than changing its display name or description.

Choose Fabric 409 when: the KQL queryset's underlying saved query content needs to be replaced.
Choose this operation when: only the KQL queryset's display name or description needs to change; its saved query content stays as is.
