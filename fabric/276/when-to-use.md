---
plane: Fabric
spotultra_id: "276"
operation_id: Items_GetEventSchemaSetDefinition
capability: event-schema-sets/event-schema-set/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/eventSchemaSets/{eventSchemaSetId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 276 — Items_GetEventSchemaSetDefinition

## Use this when

- You need the actual file contents that make up a specific EventSchemaSet, not just its display name or description.
- You're exporting an EventSchemaSet's definition to back it up or move it to another workspace.
- You want to inspect an EventSchemaSet's underlying schema files before making changes to them.
- You're building a source-control or CI/CD workflow that pulls an EventSchemaSet's current definition for comparison or version tracking.
- You need to retrieve the definition in a specific format using the `format` parameter.
- You're diagnosing an issue with an EventSchemaSet and need to see exactly what its definition files contain.
