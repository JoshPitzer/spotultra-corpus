---
plane: Fabric
spotultra_id: "272"
operation_id: Items_CreateEventSchemaSet
capability: event-schema-sets/event-schema-set/create
method: POST
path: /v1/workspaces/{workspaceId}/eventSchemaSets
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 272 — Items_CreateEventSchemaSet

## Use this when

- You need to provision a brand-new EventSchemaSet in a workspace.
- You're setting up a new EventSchemaSet with a display name and description before populating it further.
- You want to create an EventSchemaSet and supply its public definition (its underlying files) in the same call.
- You're scripting the setup of a workspace and need to create the EventSchemaSets it should contain.
- You need to apply a sensitivity label to a new EventSchemaSet as part of creating it.
- You're deploying a solution that provisions its own EventSchemaSet items rather than reusing existing ones.
