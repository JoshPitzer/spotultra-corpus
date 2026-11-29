---
plane: OneLake
spotultra_id: "79"
operation_id: OneLakeIceberg_LoadCredentials
capability: onelake/table-iceberg/load-table-credentials
method: GET
path: /iceberg/v1/{prefix}/namespaces/{namespace}/tables/{table}/credentials
host: onelake.table.fabric.microsoft.com
is_write: false
document: what-it-does
---

# OneLake 79 — OneLakeIceberg_LoadCredentials

## Operation

GET `/iceberg/v1/{prefix}/namespaces/{namespace}/tables/{table}/credentials` — OneLake plane, `onelake.table.fabric.microsoft.com`.

## What it does

Returns temporary storage credentials for an existing Iceberg table in a Fabric data item, so a client can read and write the table's files in OneLake directly.

## What it returns or changes

A `200 OK` response with a `storage-credentials` array. Each entry has a `prefix`, the HTTPS storage location it applies to, and a `config` holding an expiration time and a shared access signature (SAS) token for the OneLake DFS host. The SAS is a secret: never log it, and request a new one before it expires. A missing table gives `404` with `NoSuchTableException`. Nothing is changed.

## Who can call it and at what scope

Call it with a Microsoft Entra bearer token for the Azure Storage audience (`https://storage.azure.com/`), as a user or a service principal. The request is scoped to one table of the data item identified by `prefix`. The documentation doesn't state which permission the call itself needs; its client samples that write through vended credentials require write permission on the data item. A missing or invalid token gives `401 Unauthorized`; missing permission gives `403 Forbidden`.

## Limitations

- `prefix` comes from Get configuration (onelake/71); it is usually `{workspace}/{item}`.
- The table must already exist.
- If several credentials match a location, use the one with the longest matching `prefix`, and use each credential only for paths under its `prefix`.
- Credential prefixes are HTTPS URLs while Iceberg metadata uses ABFS locations, so a client must translate between the two when choosing a credential.
- onelake/67 can return the same credentials together with the table metadata when called with `X-Iceberg-Access-Delegation: vended-credentials`.
