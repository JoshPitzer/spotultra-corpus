---
plane: Fabric
spotultra_id: "289"
operation_id: Items_UpdateEventstream
capability: eventstream/eventstream/update
method: PATCH
path: /v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 289 — Items_UpdateEventstream

## Commonly confused with

### Fabric 285 — Items_ListEventstreams

Listing enumerates the eventstreams in a workspace; it does not change any item's properties.

Choose Fabric 285 when: the set of eventstreams in a workspace needs to be discovered.
Choose this operation when: an existing eventstream's display name or description needs to change.

### Fabric 286 — Items_CreateEventstream

Creating provisions a brand-new eventstream, rather than modifying one that already exists.

Choose Fabric 286 when: no eventstream exists yet and one needs to be provisioned.
Choose this operation when: an already-existing eventstream's display name or description needs to change.

### Fabric 287 — Items_DeleteEventstream

Deleting removes an eventstream entirely, rather than changing its properties while keeping it in place.

Choose Fabric 287 when: the eventstream itself needs to be removed from the workspace.
Choose this operation when: the eventstream should remain, but its display name or description needs to change.

### Fabric 288 — Items_GetEventstream

Getting only reads an eventstream's current properties; it does not change them.

Choose Fabric 288 when: an eventstream's current properties need to be read without changing them.
Choose this operation when: an eventstream's display name or description needs to be changed.

### Fabric 294 — Items_GetEventstreamDefinition

Retrieving a definition reads the item's full internal configuration payload; it does not change the item's top-level display name or description.

Choose Fabric 294 when: the complete definition payload of an already-identified eventstream needs to be retrieved.
Choose this operation when: only the item's top-level display name or description needs to change.

### Fabric 302 — Items_UpdateEventstreamDefinition

Updating a definition overwrites the item's full internal configuration payload (sources, transformations, destinations), a different scope of change than updating the top-level display name or description.

Choose Fabric 302 when: an existing eventstream's full definition payload needs to be replaced.
Choose this operation when: only the eventstream's display name or description needs to change, not its underlying definition.
