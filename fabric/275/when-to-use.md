---
plane: Fabric
spotultra_id: "275"
operation_id: Items_UpdateEventSchemaSet
capability: event-schema-sets/event-schema-set/update
method: PATCH
path: /v1/workspaces/{workspaceId}/eventSchemaSets/{eventSchemaSetId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 275 — Items_UpdateEventSchemaSet

## Use this when

- You need to rename an existing EventSchemaSet.
- You want to update or clear the description on an existing EventSchemaSet.
- You're standardizing naming conventions across a workspace and need to rename EventSchemaSets to match.
- You need to correct a typo in an EventSchemaSet's display name or description.
- A script needs to relabel an EventSchemaSet's metadata without touching its underlying schema content.
- You're updating an EventSchemaSet's descriptive metadata as part of a broader item-maintenance workflow.
