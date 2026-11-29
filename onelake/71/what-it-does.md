---
plane: OneLake
spotultra_id: "71"
operation_id: OneLakeIceberg_GetConfiguration
capability: onelake/table-iceberg/get-configuration
method: GET
path: /iceberg/v1/config
host: onelake.table.fabric.microsoft.com
is_write: false
document: what-it-does
---
# OneLake 71 — OneLakeIceberg_GetConfiguration

## Operation

GET `/iceberg/v1/config` — OneLake plane, `onelake.table.fabric.microsoft.com`.

## What it does

Returns the Iceberg REST Catalog configuration for a Fabric data item, including the prefix string used in every subsequent request.

## Who can call it and at what scope

The request is scoped to the named Fabric workspace and item (or, for the Table subset, workspace/item and schema or namespace). Execution identity is `either`: both user and application (service principal or managed identity) identities are supported, per the pinned OneLake Authorization documentation.

## Limitations

No restriction beyond Microsoft's published OneLake API parity and access documentation applies to this operation.
