---
plane: OneLake
spotultra_id: "26"
operation_id: PageBlob_CopyIncremental
capability: onelake/storage-blob/incremental-copy-blob
method: PUT
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: true
document: use-cases
---
# OneLake 26 — PageBlob_CopyIncremental

## 1. Incremental Copy Blob through a Storage-compatible client

A person or tool already using Azure Storage Explorer, the ADLS Gen2 SDK, or a compatible open-source library against OneLake needs the identical wire operation: PUT `/{workspaceGUID}/{itemGUID}/{itemRelativePath}` on `api.onelake.fabric.microsoft.com`. This admission captures that exact published Microsoft interface into the corpus so the same request can be constructed and verified here.

## 2. Automating incremental copy blob for a Fabric data item

An integration working directly against a Fabric lakehouse or warehouse's OneLake surface needs to incremental copy blob without going through a Fabric-specific control-plane API, because this is a file/table data-plane operation Fabric's own item APIs do not substitute for.
