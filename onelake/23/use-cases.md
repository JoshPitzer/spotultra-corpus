---
plane: OneLake
spotultra_id: "23"
operation_id: BlockBlob_CommitBlockList
capability: onelake/storage-blob/put-block-list
method: PUT
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: true
document: use-cases
---
# OneLake 23 — BlockBlob_CommitBlockList

## 1. Put Block List through a Storage-compatible client

A person or tool already using Azure Storage Explorer, the ADLS Gen2 SDK, or a compatible open-source library against OneLake needs the identical wire operation: PUT `/{workspaceGUID}/{itemGUID}/{itemRelativePath}` on `api.onelake.fabric.microsoft.com`. This admission captures that exact published Microsoft interface into the corpus so the same request can be constructed and verified here.

## 2. Automating put block list for a Fabric data item

An integration working directly against a Fabric lakehouse or warehouse's OneLake surface needs to put block list without going through a Fabric-specific control-plane API, because this is a file/table data-plane operation Fabric's own item APIs do not substitute for.
