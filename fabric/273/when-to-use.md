---
plane: Fabric
spotultra_id: "273"
operation_id: Items_DeleteEventSchemaSet
capability: event-schema-sets/event-schema-set/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/eventSchemaSets/{eventSchemaSetId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 273 — Items_DeleteEventSchemaSet

## Use this when

- You need to remove a specific EventSchemaSet from a workspace by its ID.
- You're cleaning up unused or obsolete EventSchemaSets as part of workspace housekeeping.
- You want an EventSchemaSet soft-deleted so it can potentially be recovered later, rather than permanently destroyed.
- You need to permanently and irreversibly delete an EventSchemaSet, for example to satisfy a data-retention requirement.
- You're tearing down resources created for a test or temporary project and need to remove the EventSchemaSets along with them.
- An automated cleanup script needs to delete EventSchemaSets that are no longer referenced by any workload.
