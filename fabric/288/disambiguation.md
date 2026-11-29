---
plane: Fabric
spotultra_id: "288"
operation_id: Items_GetEventstream
capability: eventstream/eventstream/get
method: GET
path: /v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 288 — Items_GetEventstream

## Commonly confused with

### Fabric 285 — Items_ListEventstreams

Listing returns every eventstream in a workspace, not the properties of one already-identified item.

Choose Fabric 285 when: the full set of eventstreams in a workspace needs to be discovered.
Choose this operation when: the properties of one specific, already-identified eventstream are needed.

### Fabric 286 — Items_CreateEventstream

Creating provisions a brand-new eventstream, rather than reading the properties of one that already exists.

Choose Fabric 286 when: no eventstream exists yet and one needs to be provisioned.
Choose this operation when: the current properties of an already-identified eventstream are needed.

### Fabric 287 — Items_DeleteEventstream

Deleting removes an eventstream by ID, rather than reading its current properties.

Choose Fabric 287 when: an already-identified eventstream needs to be removed.
Choose this operation when: the current properties of an already-identified eventstream are needed, without removing it.

### Fabric 289 — Items_UpdateEventstream

Updating changes an eventstream's display name or description, rather than only reading its current properties.

Choose Fabric 289 when: an existing eventstream's display name or description needs to change.
Choose this operation when: an eventstream's current properties need to be read without changing them.

### Fabric 294 — Items_GetEventstreamDefinition

Retrieving a definition returns the item's full internal configuration payload — sources, transformations, and destinations — not its top-level properties like display name and description.

Choose Fabric 294 when: the complete definition payload of an already-identified eventstream is needed.
Choose this operation when: only the item's top-level properties (name, description, folder, tags, sensitivity label) are needed.

### Fabric 302 — Items_UpdateEventstreamDefinition

Updating a definition overwrites the item's full internal configuration payload, rather than reading its top-level properties.

Choose Fabric 302 when: an existing eventstream's full definition payload needs to be replaced.
Choose this operation when: an eventstream's current top-level properties need to be read, not its definition.
