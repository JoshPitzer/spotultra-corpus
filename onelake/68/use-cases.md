---
plane: OneLake
spotultra_id: "68"
operation_id: OneLakeIceberg_ListTables
capability: onelake/table-iceberg/list-tables
method: GET
path: /iceberg/v1/{prefix}/namespaces/{namespace}/tables
host: onelake.table.fabric.microsoft.com
is_write: false
document: use-cases
---
# OneLake 68 — OneLakeIceberg_ListTables

## 1. List tables through a Storage-compatible client

A person or tool already using Azure Storage Explorer, the ADLS Gen2 SDK, or a compatible open-source library against OneLake needs the identical wire operation: GET `/iceberg/v1/{prefix}/namespaces/{namespace}/tables` on `onelake.table.fabric.microsoft.com`. This admission captures that exact published Microsoft interface into the corpus so the same request can be constructed and verified here.

## 2. Automating list tables for a Fabric data item

An integration working directly against a Fabric lakehouse or warehouse's OneLake surface needs to list tables without going through a Fabric-specific control-plane API, because this is a file/table data-plane operation Fabric's own item APIs do not substitute for.
