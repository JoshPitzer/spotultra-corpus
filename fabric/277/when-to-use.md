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

- You need to replace the schema files inside an existing EventSchemaSet with a new version.
- You're deploying an updated definition to an EventSchemaSet as part of a release pipeline.
- You want to overwrite an EventSchemaSet's content after making changes to its files outside the workspace.
- You need to restore an EventSchemaSet's definition from a previously exported backup.
- You want the item's metadata refreshed from a `.platform` file included in the new definition, at the same time its content is replaced.
- You're syncing an EventSchemaSet's content with the version tracked in source control.
