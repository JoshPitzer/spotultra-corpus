---
plane: OneLake
spotultra_id: "12"
operation_id: Service_GetUserDelegationKey
capability: onelake/storage-blob/get-user-delegation-key
method: POST
path: /
host: api.onelake.fabric.microsoft.com
is_write: false
document: use-cases
---
# OneLake 12 — Service_GetUserDelegationKey

## 1. Get User Delegation Key through a Storage-compatible client

A person or tool already using Azure Storage Explorer, the ADLS Gen2 SDK, or a compatible open-source library against OneLake needs the identical wire operation: POST `/` on `api.onelake.fabric.microsoft.com`. This admission captures that exact published Microsoft interface into the corpus so the same request can be constructed and verified here.

## 2. Automating get user delegation key for a Fabric data item

An integration working directly against a Fabric lakehouse or warehouse's OneLake surface needs to get user delegation key without going through a Fabric-specific control-plane API, because this is a file/table data-plane operation Fabric's own item APIs do not substitute for.
