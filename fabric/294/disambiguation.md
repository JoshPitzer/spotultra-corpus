---
plane: Fabric
spotultra_id: "294"
operation_id: Items_GetEventstreamDefinition
capability: eventstream/eventstream/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 294 — Items_GetEventstreamDefinition

## Commonly confused with

### Fabric 285 — Items_ListEventstreams

Listing enumerates the eventstreams in a workspace with top-level properties; it does not return any single item's internal definition.

Choose Fabric 285 when: the set of eventstreams in a workspace needs to be discovered.
Choose this operation when: the complete definition payload of one already-identified eventstream is needed.

### Fabric 286 — Items_CreateEventstream

Creating provisions a brand-new eventstream, optionally with an initial definition supplied by the caller, rather than reading the definition of an item that already exists.

Choose Fabric 286 when: a new eventstream needs to be provisioned, optionally with an initial definition.
Choose this operation when: the definition of an already-existing eventstream needs to be retrieved.

### Fabric 287 — Items_DeleteEventstream

Deleting removes an eventstream entirely, rather than reading its definition.

Choose Fabric 287 when: the eventstream itself needs to be removed from the workspace.
Choose this operation when: the definition payload of an already-identified eventstream needs to be retrieved.

### Fabric 288 — Items_GetEventstream

Getting returns the item's top-level properties (display name, description, folder, tags, sensitivity label), not its full internal definition.

Choose Fabric 288 when: only the item's top-level properties are needed.
Choose this operation when: the complete definition payload — sources, transformations, destinations — is needed.

### Fabric 289 — Items_UpdateEventstream

Updating changes the item's top-level display name or description, not its internal definition, and does not read anything back.

Choose Fabric 289 when: an existing eventstream's display name or description needs to change.
Choose this operation when: the eventstream's full definition payload needs to be retrieved.

### Fabric 302 — Items_UpdateEventstreamDefinition

Updating a definition writes a new definition payload to the eventstream, the opposite of reading the current one.

Choose Fabric 302 when: an existing eventstream's full definition payload needs to be replaced.
Choose this operation when: an existing eventstream's current full definition payload needs to be read.
