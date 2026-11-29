---
plane: OneLake
spotultra_id: "74"
operation_id: OneLakeIceberg_NamespaceExists
capability: onelake/table-iceberg/check-namespace
method: HEAD
path: /iceberg/v1/{prefix}/namespaces/{namespace}
host: onelake.table.fabric.microsoft.com
is_write: false
document: use-cases
---

# OneLake 74 — OneLakeIceberg_NamespaceExists

## 1. Check the schema before creating a table

A pipeline gets the catalog prefix with onelake/71, checks with onelake/74 that the `sales` schema exists, and only then creates a native Iceberg table in it with onelake/76.

## 2. Validate a configuration file

A deployment script reads a list of expected schemas from configuration and calls onelake/74 for each, reporting any that return `404` instead of listing every namespace with onelake/70.
