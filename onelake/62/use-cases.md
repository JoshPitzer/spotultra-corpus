---
plane: OneLake
spotultra_id: "62"
operation_id: OneLakeDelta_ListSchemas
capability: onelake/table-delta/list-schemas
method: GET
path: /delta/{workspace}/{item}/api/2.1/unity-catalog/schemas
host: onelake.table.fabric.microsoft.com
is_write: false
document: use-cases
---
# OneLake 62 — OneLakeDelta_ListSchemas

## 1. List schemas through a Storage-compatible client

A person or tool already using Azure Storage Explorer, the ADLS Gen2 SDK, or a compatible open-source library against OneLake needs the identical wire operation: GET `/delta/{workspace}/{item}/api/2.1/unity-catalog/schemas` on `onelake.table.fabric.microsoft.com`. This admission captures that exact published Microsoft interface into the corpus so the same request can be constructed and verified here.

## 2. Automating list schemas for a Fabric data item

An integration working directly against a Fabric lakehouse or warehouse's OneLake surface needs to list schemas without going through a Fabric-specific control-plane API, because this is a file/table data-plane operation Fabric's own item APIs do not substitute for.

## 3. Inventory of every table in a schema-enabled lakehouse

A person wants every table of a lakehouse that has schemas enabled. Fabric 425 refuses such a lakehouse, so the schemas are listed here first and each schema's tables are then listed with OneLake 64, one call per schema.
