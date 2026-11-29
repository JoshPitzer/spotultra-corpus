---
plane: OneLake
spotultra_id: "4"
operation_id: PageBlob_GetPageRanges
capability: onelake/storage-blob/get-page-ranges-get-page-ranges-diff
method: GET
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: false
document: use-cases
---
# OneLake 4 — PageBlob_GetPageRanges

## 1. Get Page Ranges / Get Page Ranges Diff through a Storage-compatible client

A person or tool already using Azure Storage Explorer, the ADLS Gen2 SDK, or a compatible open-source library against OneLake needs the identical wire operation: GET `/{workspaceGUID}/{itemGUID}/{itemRelativePath}` on `api.onelake.fabric.microsoft.com`. This admission captures that exact published Microsoft interface into the corpus so the same request can be constructed and verified here.

## 2. Automating get page ranges / get page ranges diff for a Fabric data item

An integration working directly against a Fabric lakehouse or warehouse's OneLake surface needs to get page ranges / get page ranges diff without going through a Fabric-specific control-plane API, because this is a file/table data-plane operation Fabric's own item APIs do not substitute for.
