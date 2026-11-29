---
plane: Fabric
spotultra_id: "405"
operation_id: Items_DeleteKQLQueryset
capability: kql/kql-queryset/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/kqlQuerysets/{kqlQuerysetId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 405 — Items_DeleteKQLQueryset

## Commonly confused with

### Fabric 403 — Items_ListKQLQuerysets

This operation reads back the KQL querysets a workspace holds, requiring only a viewer workspace role, rather than removing one.

Choose Fabric 403 when: the goal is to see which KQL querysets exist in a workspace, for example to find the id of the one to remove.
Choose this operation when: the id of the KQL queryset to remove is already known and the goal is to delete it.

### Fabric 404 — Items_CreateKQLQueryset

This operation adds a brand-new KQL queryset to a workspace, requiring a contributor workspace role, rather than removing an existing one.

Choose Fabric 404 when: the goal is to add a new KQL queryset to a workspace.
Choose this operation when: the goal is to remove an existing, already-identified KQL queryset.

### Fabric 406 — Items_GetKQLQueryset

This operation retrieves the properties of one specific KQL queryset by its id, requiring only read permissions, rather than removing it.

Choose Fabric 406 when: the goal is to read a KQL queryset's current properties, with the item left untouched.
Choose this operation when: the goal is to remove the KQL queryset entirely.

### Fabric 407 — Items_UpdateKQLQueryset

This operation changes the display name or description of one specific KQL queryset while leaving it in place, rather than removing it.

Choose Fabric 407 when: the KQL queryset should stay but its display name or description needs to change.
Choose this operation when: the KQL queryset itself should be removed from the workspace.

### Fabric 408 — Items_GetKQLQuerysetDefinition

This operation retrieves the full definition payload of one specific KQL queryset, requiring read and write permissions on the item, rather than removing it.

Choose Fabric 408 when: the goal is to read the KQL queryset's saved query content, with the item left in place.
Choose this operation when: the goal is to remove the KQL queryset from the workspace.

### Fabric 409 — Items_UpdateKQLQuerysetDefinition

This operation overwrites the full definition payload of one specific KQL queryset while keeping the item itself in place, rather than removing it.

Choose Fabric 409 when: the KQL queryset should stay but its underlying saved query content needs to be replaced.
Choose this operation when: the KQL queryset itself should be removed from the workspace.
