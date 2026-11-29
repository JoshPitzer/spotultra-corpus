---
plane: OneLake
spotultra_id: "51"
operation_id: Path_Update
capability: onelake/storage-dfs/path-update-set-properties-action-setproperties
method: PATCH
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: true
document: use-cases
---
# OneLake 51 — Path_Update

## 1. Path Update — Set Properties (action=setProperties) through a Storage-compatible client

A person or tool already using Azure Storage Explorer, the ADLS Gen2 SDK, or a compatible open-source library against OneLake needs the identical wire operation: PATCH `/{workspaceGUID}/{itemGUID}/{itemRelativePath}` on `api.onelake.fabric.microsoft.com`. This admission captures that exact published Microsoft interface into the corpus so the same request can be constructed and verified here.

## 2. Automating path update — set properties (action=setproperties) for a Fabric data item

An integration working directly against a Fabric lakehouse or warehouse's OneLake surface needs to path update — set properties (action=setproperties) without going through a Fabric-specific control-plane API, because this is a file/table data-plane operation Fabric's own item APIs do not substitute for.
