---
plane: Fabric
spotultra_id: "378"
operation_id: OneLakeShortcuts_CreateShortcut
capability: onelake/shortcuts/create
method: POST
path: /v1/workspaces/{workspaceId}/items/{itemId}/shortcuts
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 378 — OneLakeShortcuts_CreateShortcut

## Use this when

- Someone wants to add a single new shortcut to a lakehouse or other Fabric item that points at data in another Fabric item, without copying that data.
- Someone wants to give a Fabric item access to data sitting in an external system such as Amazon S3, ADLS Gen2, Google Cloud Storage, Dataverse, Azure Blob Storage, or OneDrive/SharePoint, by adding one shortcut.
- Someone needs to repoint or overwrite one existing shortcut to a new target, using a conflict policy that allows the overwrite.
- Someone wants a new shortcut created under a fresh, automatically generated name if one with the intended name already exists at that path.
- Someone is setting up a single shortcut and wants the create call to fail safely (abort) rather than silently overwrite anything already there.
