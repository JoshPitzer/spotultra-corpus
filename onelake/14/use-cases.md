---
plane: OneLake
spotultra_id: "14"
operation_id: BlockBlob_UploadBlobFromUrl
capability: onelake/storage-blob/put-blob-from-url-block-blob
method: PUT
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: true
document: use-cases
---
# OneLake 14 — BlockBlob_UploadBlobFromUrl

## 1. Put Blob From URL (Block Blob) through a Storage-compatible client

A person or tool already using Azure Storage Explorer, the ADLS Gen2 SDK, or a compatible open-source library against OneLake needs the identical wire operation: PUT `/{workspaceGUID}/{itemGUID}/{itemRelativePath}` on `api.onelake.fabric.microsoft.com`. This admission captures that exact published Microsoft interface into the corpus so the same request can be constructed and verified here.

## 2. Automating put blob from url (block blob) for a Fabric data item

An integration working directly against a Fabric lakehouse or warehouse's OneLake surface needs to put blob from url (block blob) without going through a Fabric-specific control-plane API, because this is a file/table data-plane operation Fabric's own item APIs do not substitute for.
