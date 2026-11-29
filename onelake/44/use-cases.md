---
plane: OneLake
spotultra_id: "44"
operation_id: Path_GetProperties
capability: onelake/storage-dfs/get-properties
method: HEAD
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: false
document: use-cases
---
# OneLake 44 — Path_GetProperties

## 1. Get Properties through a Storage-compatible client

A person or tool already using Azure Storage Explorer, the ADLS Gen2 SDK, or a compatible open-source library against OneLake needs the identical wire operation: HEAD `/{workspaceGUID}/{itemGUID}/{itemRelativePath}` on `api.onelake.fabric.microsoft.com`. This admission captures that exact published Microsoft interface into the corpus so the same request can be constructed and verified here.

## 2. Automating get properties for a Fabric data item

An integration working directly against a Fabric lakehouse or warehouse's OneLake surface needs to get properties without going through a Fabric-specific control-plane API, because this is a file/table data-plane operation Fabric's own item APIs do not substitute for.
