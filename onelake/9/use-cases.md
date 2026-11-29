---
plane: OneLake
spotultra_id: "9"
operation_id: OneLakeStorage_HeadContainerProperties
capability: onelake/storage-blob/get-container-properties-head
method: HEAD
path: /{workspaceGUID}
host: api.onelake.fabric.microsoft.com
is_write: false
document: use-cases
---
# OneLake 9 — OneLakeStorage_HeadContainerProperties

## 1. Get Container Properties (HEAD) through a Storage-compatible client

A person or tool already using Azure Storage Explorer, the ADLS Gen2 SDK, or a compatible open-source library against OneLake needs the identical wire operation: HEAD `/{workspaceGUID}` on `api.onelake.fabric.microsoft.com`. This admission captures that exact published Microsoft interface into the corpus so the same request can be constructed and verified here.

## 2. Automating get container properties (head) for a Fabric data item

An integration working directly against a Fabric lakehouse or warehouse's OneLake surface needs to get container properties (head) without going through a Fabric-specific control-plane API, because this is a file/table data-plane operation Fabric's own item APIs do not substitute for.
