---
plane: OneLake
spotultra_id: "43"
operation_id: Path_Read
capability: onelake/storage-dfs/read-download
method: GET
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: false
document: use-cases
---
# OneLake 43 — Path_Read

## 1. Read / Download through a Storage-compatible client

A person or tool already using Azure Storage Explorer, the ADLS Gen2 SDK, or a compatible open-source library against OneLake needs the identical wire operation: GET `/{workspaceGUID}/{itemGUID}/{itemRelativePath}` on `api.onelake.fabric.microsoft.com`. This admission captures that exact published Microsoft interface into the corpus so the same request can be constructed and verified here.

## 2. Automating read / download for a Fabric data item

An integration working directly against a Fabric lakehouse or warehouse's OneLake surface needs to read / download without going through a Fabric-specific control-plane API, because this is a file/table data-plane operation Fabric's own item APIs do not substitute for.
