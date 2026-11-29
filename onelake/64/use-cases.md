---
plane: OneLake
spotultra_id: "64"
operation_id: OneLakeDelta_ListTables
capability: onelake/table-delta/list-tables
method: GET
path: /delta/{workspace}/{item}/api/2.1/unity-catalog/tables
host: onelake.table.fabric.microsoft.com
is_write: false
document: use-cases
---
# OneLake 64 — OneLakeDelta_ListTables

## 1. List tables through a Storage-compatible client

A person or tool already using Azure Storage Explorer, the ADLS Gen2 SDK, or a compatible open-source library against OneLake needs the identical wire operation: GET `/delta/{workspace}/{item}/api/2.1/unity-catalog/tables` on `onelake.table.fabric.microsoft.com`. This admission captures that exact published Microsoft interface into the corpus so the same request can be constructed and verified here.

## 2. Automating list tables for a Fabric data item

An integration working directly against a Fabric lakehouse or warehouse's OneLake surface needs to list tables without going through a Fabric-specific control-plane API, because this is a file/table data-plane operation Fabric's own item APIs do not substitute for.

## 3. Listing the tables of a schema-enabled lakehouse

A person asks for the tables in the `sales` schema of a lakehouse that has schemas enabled. Fabric 425 refuses such a lakehouse, so this operation is called with that lakehouse as the catalog and `sales` as the schema. For every table of the lakehouse, the schemas are listed first with OneLake 62 and this operation is called once per schema.
