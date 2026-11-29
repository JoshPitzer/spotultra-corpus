---
plane: Fabric
spotultra_id: "286"
operation_id: Items_CreateEventstream
capability: eventstream/eventstream/create
method: POST
path: /v1/workspaces/{workspaceId}/eventstreams
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 286 — Items_CreateEventstream

## Commonly confused with

### Fabric 285 — Items_ListEventstreams

Listing enumerates the eventstreams that already exist in a workspace; it does not provision anything new.

Choose Fabric 285 when: the existing eventstreams in a workspace need to be reviewed or searched.
Choose this operation when: a new eventstream needs to be provisioned in a workspace.

### Fabric 287 — Items_DeleteEventstream

Deleting removes an existing eventstream by ID, the opposite of provisioning a new one.

Choose Fabric 287 when: an already-identified eventstream needs to be removed from a workspace.
Choose this operation when: a new eventstream needs to be provisioned in a workspace.

### Fabric 288 — Items_GetEventstream

Getting returns the properties of an eventstream that already exists, rather than creating a new one.

Choose Fabric 288 when: the current properties of an already-identified eventstream are needed.
Choose this operation when: no eventstream exists yet and one needs to be provisioned.

### Fabric 289 — Items_UpdateEventstream

Updating changes the display name or description of an existing eventstream, rather than provisioning a new item.

Choose Fabric 289 when: an existing eventstream's display name or description needs to change.
Choose this operation when: the eventstream does not exist yet and needs to be created.

### Fabric 294 — Items_GetEventstreamDefinition

Retrieving a definition reads the full configuration payload of an eventstream that already exists.

Choose Fabric 294 when: the full definition payload of an already-identified eventstream needs to be retrieved.
Choose this operation when: a new eventstream needs to be provisioned, optionally with an initial definition supplied at creation.

### Fabric 302 — Items_UpdateEventstreamDefinition

Updating a definition overwrites the full configuration payload of an eventstream that already exists, rather than provisioning a new item.

Choose Fabric 302 when: an existing eventstream's full definition payload needs to be replaced.
Choose this operation when: the eventstream does not exist yet and needs to be created, whether empty or with an initial definition.
