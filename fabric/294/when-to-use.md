---
plane: Fabric
spotultra_id: "294"
operation_id: Items_GetEventstreamDefinition
capability: eventstream/eventstream/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 294 — Items_GetEventstreamDefinition

## Use this when

- I need to inspect the full internal configuration of an eventstream — its sources, transformations, and destinations — not just its display name and description.
- I want to export an eventstream's definition so it can be reused or replicated elsewhere.
- I need to review what an eventstream is actually doing internally before making changes to it.
- I want to retrieve an eventstream's definition as the basis for an update I'll submit afterward.
- I'm auditing the structure of an eventstream and need its complete definition payload.
- I need to back up an eventstream's configuration before modifying it.
