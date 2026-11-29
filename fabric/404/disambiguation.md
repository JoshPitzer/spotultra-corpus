---
plane: Fabric
spotultra_id: "404"
operation_id: Items_CreateKQLQueryset
capability: kql/kql-queryset/create
method: POST
path: /v1/workspaces/{workspaceId}/kqlQuerysets
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 404 — Items_CreateKQLQueryset

## Commonly confused with

### Fabric 403 — Items_ListKQLQuerysets

This operation reads back the KQL querysets a workspace already has, requiring only a viewer workspace role, rather than adding a new one.

Choose Fabric 403 when: the goal is to see which KQL querysets already exist in a workspace, with nothing being created.
Choose this operation when: the goal is to add a brand-new KQL queryset to a workspace.

### Fabric 405 — Items_DeleteKQLQueryset

This operation removes one specific, already-identified KQL queryset, requiring write permissions on that item, rather than adding a new one.

Choose Fabric 405 when: an existing KQL queryset's id is known and the goal is to remove it.
Choose this operation when: the goal is to add a brand-new KQL queryset rather than remove an existing one.

### Fabric 406 — Items_GetKQLQueryset

This operation retrieves the properties of one specific, already-existing KQL queryset by its id, rather than creating a new one.

Choose Fabric 406 when: the KQL queryset already exists and its current properties are needed.
Choose this operation when: the KQL queryset doesn't exist yet and needs to be created.

### Fabric 407 — Items_UpdateKQLQueryset

This operation changes the display name or description of one specific, already-existing KQL queryset, requiring read and write permissions on that item, rather than creating a new one.

Choose Fabric 407 when: the KQL queryset already exists and only its display name or description needs to change.
Choose this operation when: the KQL queryset doesn't exist yet and needs to be created for the first time.

### Fabric 408 — Items_GetKQLQuerysetDefinition

This operation retrieves the full definition payload of one specific, already-existing KQL queryset, rather than creating a new item.

Choose Fabric 408 when: the KQL queryset already exists and its full definition content needs to be read.
Choose this operation when: the KQL queryset doesn't exist yet and needs to be created, optionally with a definition supplied at creation time.

### Fabric 409 — Items_UpdateKQLQuerysetDefinition

This operation overwrites the full definition payload of one specific, already-existing KQL queryset, requiring read and write permissions on that item, rather than creating a new item.

Choose Fabric 409 when: the KQL queryset already exists and its definition content needs to be replaced.
Choose this operation when: the KQL queryset doesn't exist yet and needs to be created, whether empty or with an initial definition.
