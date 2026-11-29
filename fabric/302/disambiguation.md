---
plane: Fabric
spotultra_id: "302"
operation_id: Items_UpdateEventstreamDefinition
capability: eventstream/eventstream/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 302 — Items_UpdateEventstreamDefinition

## Commonly confused with

### Fabric 285 — Items_ListEventstreams

Listing enumerates the eventstreams in a workspace; it does not touch any item's internal definition.

Choose Fabric 285 when: the set of eventstreams in a workspace needs to be discovered.
Choose this operation when: an existing eventstream's full definition payload needs to be replaced.

### Fabric 286 — Items_CreateEventstream

Creating provisions a brand-new eventstream, whether empty or with an initial definition, rather than replacing the definition of one that already exists.

Choose Fabric 286 when: the eventstream does not exist yet and needs to be created.
Choose this operation when: an existing eventstream's full definition payload needs to be replaced.

### Fabric 287 — Items_DeleteEventstream

Deleting removes an eventstream entirely, rather than replacing its internal definition while keeping the item in place.

Choose Fabric 287 when: the eventstream itself needs to be removed from the workspace.
Choose this operation when: the eventstream should remain, but its full definition payload needs to be replaced.

### Fabric 288 — Items_GetEventstream

Getting reads the item's top-level properties (display name, description, folder, tags, sensitivity label); it does not touch or return the internal definition.

Choose Fabric 288 when: only the item's top-level properties need to be read.
Choose this operation when: the eventstream's full definition payload needs to be replaced.

### Fabric 289 — Items_UpdateEventstream

Updating changes only the item's top-level display name or description, not its internal definition of sources, transformations, and destinations.

Choose Fabric 289 when: only the eventstream's display name or description needs to change.
Choose this operation when: the eventstream's full definition payload — its internal configuration — needs to be replaced.

### Fabric 294 — Items_GetEventstreamDefinition

Retrieving a definition reads the current definition payload, the opposite of writing a new one.

Choose Fabric 294 when: an existing eventstream's current full definition payload needs to be read.
Choose this operation when: an existing eventstream's full definition payload needs to be replaced.
