---
plane: Fabric
spotultra_id: "287"
operation_id: Items_DeleteEventstream
capability: eventstream/eventstream/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 287 — Items_DeleteEventstream

## Commonly confused with

### Fabric 285 — Items_ListEventstreams

Listing enumerates the eventstreams present in a workspace; it does not remove anything.

Choose Fabric 285 when: the set of eventstreams in a workspace needs to be reviewed or searched.
Choose this operation when: a specific, already-identified eventstream needs to be removed.

### Fabric 286 — Items_CreateEventstream

Creating provisions a brand-new eventstream, the opposite of removing an existing one.

Choose Fabric 286 when: a new eventstream needs to be provisioned in a workspace.
Choose this operation when: an existing eventstream needs to be removed from a workspace.

### Fabric 288 — Items_GetEventstream

Getting reads the properties of an eventstream by ID without changing anything about it.

Choose Fabric 288 when: the current properties of an already-identified eventstream are needed, without removing it.
Choose this operation when: that eventstream needs to be removed from the workspace.

### Fabric 289 — Items_UpdateEventstream

Updating changes the display name or description of an existing eventstream while leaving it in place, rather than removing it.

Choose Fabric 289 when: an existing eventstream's display name or description needs to change, but the item itself should remain.
Choose this operation when: the eventstream itself needs to be removed from the workspace.

### Fabric 294 — Items_GetEventstreamDefinition

Retrieving a definition reads the full configuration payload of an eventstream without removing it.

Choose Fabric 294 when: the full definition payload of an already-identified eventstream needs to be retrieved.
Choose this operation when: that eventstream needs to be removed from the workspace.

### Fabric 302 — Items_UpdateEventstreamDefinition

Updating a definition overwrites the full configuration payload of an eventstream while leaving the item itself in place, rather than removing it.

Choose Fabric 302 when: an existing eventstream's full definition payload needs to be replaced.
Choose this operation when: the eventstream itself needs to be removed from the workspace.
