---
plane: OneLake
spotultra_id: "46"
operation_id: Path_GetProperties
capability: onelake/storage-dfs/path-get-properties-get-access-control-list-action-getaccesscontrol
method: HEAD
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: false
document: use-cases
---
# OneLake 46 — Path_GetProperties

## 1. Path Get Properties — Get Access Control List (action=getAccessControl) through a Storage-compatible client

A person or tool already using Azure Storage Explorer, the ADLS Gen2 SDK, or a compatible open-source library against OneLake needs the identical wire operation: HEAD `/{workspaceGUID}/{itemGUID}/{itemRelativePath}` on `api.onelake.fabric.microsoft.com`. This admission captures that exact published Microsoft interface into the corpus so the same request can be constructed and verified here.

## 2. Automating path get properties — get access control list (action=getaccesscontrol) for a Fabric data item

An integration working directly against a Fabric lakehouse or warehouse's OneLake surface needs to path get properties — get access control list (action=getaccesscontrol) without going through a Fabric-specific control-plane API, because this is a file/table data-plane operation Fabric's own item APIs do not substitute for.
