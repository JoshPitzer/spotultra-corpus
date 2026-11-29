---
plane: Fabric
spotultra_id: "403"
operation_id: Items_ListKQLQuerysets
capability: kql/kql-queryset/list
method: GET
path: /v1/workspaces/{workspaceId}/kqlQuerysets
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 403 — Items_ListKQLQuerysets

## Commonly confused with

### Fabric 404 — Items_CreateKQLQueryset

This operation adds a brand-new KQL queryset to a workspace, requiring a contributor workspace role, rather than reading back the workspace's existing KQL querysets.

Choose Fabric 404 when: the goal is to create a new KQL queryset in a workspace, optionally supplying its display name, description, and definition.
Choose this operation when: the goal is to see the KQL querysets that already exist in a workspace, with no changes made.

### Fabric 405 — Items_DeleteKQLQueryset

This operation permanently or soft-deletes one specific, already-identified KQL queryset by its id, requiring write permissions on that item, rather than returning the set of KQL querysets in a workspace.

Choose Fabric 405 when: the id of the KQL queryset to remove is already known and the goal is to delete it.
Choose this operation when: the goal is to see which KQL querysets exist in a workspace, for example to find that id in the first place.

### Fabric 406 — Items_GetKQLQueryset

This operation retrieves the properties of one specific, already-identified KQL queryset by its id, rather than returning every KQL queryset in a workspace.

Choose Fabric 406 when: the KQL queryset's id is already known and only that single item's properties are needed.
Choose this operation when: the id isn't known yet, or the goal is to see the full set of KQL querysets in a workspace rather than one item.

### Fabric 407 — Items_UpdateKQLQueryset

This operation changes the display name or description of one specific, already-identified KQL queryset, requiring read and write permissions on that item, rather than reading the workspace's list of KQL querysets.

Choose Fabric 407 when: the KQL queryset's id is already known and its display name or description needs to change.
Choose this operation when: the goal is only to see which KQL querysets exist in the workspace, with nothing being changed.

### Fabric 408 — Items_GetKQLQuerysetDefinition

This operation retrieves the full definition payload — the saved query tabs and data source configuration — of one specific, already-identified KQL queryset, rather than a workspace-level listing of KQL querysets.

Choose Fabric 408 when: the KQL queryset's id is already known and its full internal definition content is needed, not just its listed properties.
Choose this operation when: the goal is to discover which KQL querysets exist in a workspace and their top-level properties, not their full definition content.

### Fabric 409 — Items_UpdateKQLQuerysetDefinition

This operation overwrites the full definition payload of one specific, already-identified KQL queryset, requiring read and write permissions on that item, rather than reading the workspace's list of KQL querysets.

Choose Fabric 409 when: the KQL queryset's id is already known and its underlying definition content needs to be replaced.
Choose this operation when: the goal is only to see which KQL querysets exist in the workspace, with nothing being changed.
