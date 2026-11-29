---
plane: OneLake
spotultra_id: "78"
operation_id: OneLakeIceberg_DropTable
capability: onelake/table-iceberg/drop-table
method: DELETE
path: /iceberg/v1/{prefix}/namespaces/{namespace}/tables/{table}
host: onelake.table.fabric.microsoft.com
is_write: true
document: when-to-use
---

# OneLake 78 — OneLakeIceberg_DropTable

## Use this when

- I want to delete an Iceberg table and its data from a lakehouse.
- I'm cleaning up test tables created through the Iceberg catalog.
- My Iceberg client issues a drop-table call and I want it to work against OneLake.
