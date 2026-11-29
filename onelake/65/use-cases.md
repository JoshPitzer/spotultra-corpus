---
plane: OneLake
spotultra_id: "65"
operation_id: OneLakeDelta_SchemaExists
capability: onelake/table-delta/schema-exists-head
method: HEAD
path: /delta/{workspace}/{item}/api/2.1/unity-catalog/schemas/{schema}
host: onelake.table.fabric.microsoft.com
is_write: false
document: use-cases
---
# OneLake 65 — OneLakeDelta_SchemaExists

## 1. Schema exists (HEAD) through a Storage-compatible client

A person or tool already using Azure Storage Explorer, the ADLS Gen2 SDK, or a compatible open-source library against OneLake needs the identical wire operation: HEAD `/delta/{workspace}/{item}/api/2.1/unity-catalog/schemas/{schema}` on `onelake.table.fabric.microsoft.com`. This admission captures that exact published Microsoft interface into the corpus so the same request can be constructed and verified here.

## 2. Automating schema exists (head) for a Fabric data item

An integration working directly against a Fabric lakehouse or warehouse's OneLake surface needs to schema exists (head) without going through a Fabric-specific control-plane API, because this is a file/table data-plane operation Fabric's own item APIs do not substitute for.
