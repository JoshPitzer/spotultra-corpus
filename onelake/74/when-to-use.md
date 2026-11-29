---
plane: OneLake
spotultra_id: "74"
operation_id: OneLakeIceberg_NamespaceExists
capability: onelake/table-iceberg/check-namespace
method: HEAD
path: /iceberg/v1/{prefix}/namespaces/{namespace}
host: onelake.table.fabric.microsoft.com
is_write: false
document: when-to-use
---

# OneLake 74 — OneLakeIceberg_NamespaceExists

## Use this when

- I want to know whether a schema exists in a lakehouse before I create a table in it.
- My Iceberg client checks namespace existence before loading tables.
- I need a cheap yes-or-no answer about a schema without downloading anything.
