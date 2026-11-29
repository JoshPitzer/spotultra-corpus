---
plane: Fabric
spotultra_id: "405"
operation_id: Items_DeleteKQLQueryset
capability: kql/kql-queryset/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/kqlQuerysets/{kqlQuerysetId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 405 — Items_DeleteKQLQueryset

## Use this when

- You want to remove a KQL queryset from a workspace that's no longer needed.
- You're cleaning up a workspace and need to get rid of stale or duplicate saved query sets.
- You want a KQL queryset removed but kept recoverable in case it's needed again, using the default soft-delete behavior.
- You need a KQL queryset permanently and irreversibly removed, and want to make sure it can never be recovered.
- You're decommissioning a project or workspace and need to delete the KQL querysets that belonged to it.
- You created a KQL queryset by mistake and want it gone.
