---
plane: OneLake
spotultra_id: "78"
operation_id: OneLakeIceberg_DropTable
capability: onelake/table-iceberg/drop-table
method: DELETE
path: /iceberg/v1/{prefix}/namespaces/{namespace}/tables/{table}
host: onelake.table.fabric.microsoft.com
is_write: true
document: use-cases
---

# OneLake 78 — OneLakeIceberg_DropTable

## 1. Clean up after a test run

A test harness that created tables with onelake/76 drops each of them with onelake/78 at the end of the run, after checking with onelake/75 that they still exist.

## 2. Retire an obsolete table

A data owner confirms with onelake/67 that `dbo/web_events_old` is the table they mean, then drops it with onelake/78, knowing that its data files go with it.
