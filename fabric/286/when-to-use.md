---
plane: Fabric
spotultra_id: "286"
operation_id: Items_CreateEventstream
capability: eventstream/eventstream/create
method: POST
path: /v1/workspaces/{workspaceId}/eventstreams
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 286 — Items_CreateEventstream

## Use this when

- I need a brand-new eventstream set up in a workspace so I can start streaming data into Fabric.
- I want to create an eventstream with a description so its purpose is clear to teammates.
- I need to provision an eventstream inside a specific folder of a workspace rather than at the workspace root.
- I want to create an eventstream that's pre-populated with a full definition, instead of starting from an empty one.
- I need a new eventstream created with a particular sensitivity label already applied.
- I'm setting up real-time data ingestion for a project and the eventstream item doesn't exist yet.
