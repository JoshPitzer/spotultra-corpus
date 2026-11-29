---
plane: OneLake
spotultra_id: "79"
operation_id: OneLakeIceberg_LoadCredentials
capability: onelake/table-iceberg/load-table-credentials
method: GET
path: /iceberg/v1/{prefix}/namespaces/{namespace}/tables/{table}/credentials
host: onelake.table.fabric.microsoft.com
is_write: false
document: use-cases
---

# OneLake 79 — OneLakeIceberg_LoadCredentials

## 1. Write data files with vended credentials

An ingestion job loads the table with onelake/67 to find its storage location, calls onelake/79 for credentials, picks the one whose `prefix` best matches that location, writes Parquet files with an ADLS client using the SAS, and commits them with onelake/77.

## 2. Refresh credentials during a long job

A long-running writer tracks each credential's expiration time and calls onelake/79 again shortly before it passes, without reloading the table metadata.

## 3. Read a table's files from a storage client

An analytics tool that reads Parquet directly calls onelake/79 for a table, then reads the files under the returned `prefix` with the SAS, keeping the token out of its logs.
