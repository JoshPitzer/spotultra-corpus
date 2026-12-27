---
plane: Fabric
spotultra_id: "277"
operation_id: Items_UpdateEventSchemaSetDefinition
capability: event-schema-sets/event-schema-set/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/eventSchemaSets/{eventSchemaSetId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 277 — Items_UpdateEventSchemaSetDefinition

## Use this when

- You need to add or change event types, schemas or schema versions in an existing EventSchemaSet.
- You're deploying an updated definition to an EventSchemaSet as part of a release pipeline.
- You want to apply changes to an EventSchemaSet that were made to its files outside the workspace.
- You need to bring back an event type or schema from a previously exported definition.
- You want the item's metadata refreshed from a `.platform` file included in the new definition, at the same time its content is updated.
- You're adding what is new in source control to an EventSchemaSet.
