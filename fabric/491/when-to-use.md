---
plane: Fabric
spotultra_id: "491"
operation_id: Items_DeleteMountedDataFactory
capability: data-factory/mounted-data-factory/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/mountedDataFactories/{mountedDataFactoryId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 491 — Items_DeleteMountedDataFactory

## Use this when

- You want to remove a specific mounted data factory that's no longer needed from a workspace.
- You are decommissioning a workspace and need to remove each mounted data factory item it contains.
- You mounted a data factory by mistake or with the wrong configuration and want to remove it, ideally leaving it recoverable via soft delete.
- You need to permanently and irrecoverably remove a mounted data factory item, for example to satisfy a data-retention requirement, using a hard delete.
- You are cleaning up duplicate or obsolete mounted data factory items identified during an audit.
