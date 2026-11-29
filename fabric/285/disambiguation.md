---
plane: Fabric
spotultra_id: "285"
operation_id: Items_ListEventstreams
capability: eventstream/eventstream/list
method: GET
path: /v1/workspaces/{workspaceId}/eventstreams
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 285 — Items_ListEventstreams

## Commonly confused with

### Fabric 286 — Items_CreateEventstream

Creating a brand-new eventstream is a write operation that provisions an item, distinct from listing the items that already exist.

Choose Fabric 286 when: a new eventstream needs to be provisioned in a workspace.
Choose this operation when: the existing eventstreams in a workspace need to be enumerated.

### Fabric 287 — Items_DeleteEventstream

Deleting removes one specific eventstream identified by its ID, rather than enumerating all of them.

Choose Fabric 287 when: a specific, already-identified eventstream needs to be removed from a workspace.
Choose this operation when: the set of eventstreams in a workspace needs to be discovered or reviewed.

### Fabric 288 — Items_GetEventstream

Getting a single eventstream returns the properties of one already-identified item by ID, not the full set of items in a workspace.

Choose Fabric 288 when: the properties of one specific, already-identified eventstream are needed.
Choose this operation when: the full set of eventstreams in a workspace needs to be discovered.

### Fabric 289 — Items_UpdateEventstream

Updating changes the display name or description of one specific eventstream, rather than enumerating items.

Choose Fabric 289 when: an existing eventstream's display name or description needs to change.
Choose this operation when: the eventstreams present in a workspace need to be listed, not modified.

### Fabric 294 — Items_GetEventstreamDefinition

Retrieving a definition returns the full underlying configuration payload of one specific eventstream, not the list of items in a workspace.

Choose Fabric 294 when: the complete definition payload of one already-identified eventstream is needed.
Choose this operation when: only the set of eventstreams in a workspace is needed, not their internal definitions.

### Fabric 302 — Items_UpdateEventstreamDefinition

Updating a definition overwrites the full underlying configuration of one specific eventstream, rather than enumerating items.

Choose Fabric 302 when: an existing eventstream's full definition payload needs to be replaced.
Choose this operation when: the eventstreams present in a workspace need to be listed, not modified.
