---
plane: OneLake
spotultra_id: "56"
operation_id: Path_Lease
capability: onelake/storage-dfs/path-lease-renew
method: POST
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: true
document: use-cases
---
# OneLake 56 — Path_Lease

## 1. Path Lease — Renew through a Storage-compatible client

A person or tool already using Azure Storage Explorer, the ADLS Gen2 SDK, or a compatible open-source library against OneLake needs the identical wire operation: POST `/{workspaceGUID}/{itemGUID}/{itemRelativePath}` on `api.onelake.fabric.microsoft.com`. This admission captures that exact published Microsoft interface into the corpus so the same request can be constructed and verified here.

## 2. Automating path lease — renew for a Fabric data item

An integration working directly against a Fabric lakehouse or warehouse's OneLake surface needs to path lease — renew without going through a Fabric-specific control-plane API, because this is a file/table data-plane operation Fabric's own item APIs do not substitute for.
