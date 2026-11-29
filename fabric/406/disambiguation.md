---
plane: Fabric
spotultra_id: "406"
operation_id: Items_GetKQLQueryset
capability: kql/kql-queryset/get
method: GET
path: /v1/workspaces/{workspaceId}/kqlQuerysets/{kqlQuerysetId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 406 — Items_GetKQLQueryset

## Commonly confused with

### Fabric 403 — Items_ListKQLQuerysets

This operation returns every KQL queryset in a workspace, rather than one specific item already identified by id.

Choose Fabric 403 when: the id of the KQL queryset isn't known yet, or the goal is a full listing rather than one item.
Choose this operation when: the KQL queryset's id is already known and only that single item's properties are needed.

### Fabric 404 — Items_CreateKQLQueryset

This operation adds a brand-new KQL queryset to a workspace, requiring a contributor workspace role, rather than reading an existing one.

Choose Fabric 404 when: the KQL queryset doesn't exist yet and needs to be created.
Choose this operation when: the KQL queryset already exists and its current properties are needed.

### Fabric 405 — Items_DeleteKQLQueryset

This operation removes one specific KQL queryset, requiring write permissions on that item, rather than reading its properties.

Choose Fabric 405 when: the goal is to remove the KQL queryset entirely.
Choose this operation when: the goal is to read the KQL queryset's current properties, with the item left untouched.

### Fabric 407 — Items_UpdateKQLQueryset

This operation changes the display name or description of one specific KQL queryset, requiring read and write permissions on that item, rather than only reading it.

Choose Fabric 407 when: the KQL queryset's display name or description needs to change.
Choose this operation when: the goal is only to read the KQL queryset's current properties, with nothing changed.

### Fabric 408 — Items_GetKQLQuerysetDefinition

This operation retrieves the full definition payload — the saved query tabs and data source configuration — of one specific KQL queryset, rather than its top-level listed properties.

Choose Fabric 408 when: the goal is the KQL queryset's full internal definition content, not just its display name, description, and other listed properties.
Choose this operation when: the goal is the KQL queryset's standard properties — display name, description, folder, tags, sensitivity label — not its full definition content.

### Fabric 409 — Items_UpdateKQLQuerysetDefinition

This operation overwrites the full definition payload of one specific KQL queryset, requiring read and write permissions on that item, rather than only reading its properties.

Choose Fabric 409 when: the KQL queryset's underlying saved query content needs to be replaced.
Choose this operation when: the goal is only to read the KQL queryset's current properties, with nothing changed.
