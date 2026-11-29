---
plane: OneLake
spotultra_id: "79"
operation_id: OneLakeIceberg_LoadCredentials
capability: onelake/table-iceberg/load-table-credentials
method: GET
path: /iceberg/v1/{prefix}/namespaces/{namespace}/tables/{table}/credentials
host: onelake.table.fabric.microsoft.com
is_write: false
document: disambiguation
---

# OneLake 79 — OneLakeIceberg_LoadCredentials

## Commonly confused with

### OneLake 67 — OneLakeIceberg_GetTable

Returns the table's metadata; with `X-Iceberg-Access-Delegation: vended-credentials` it also returns the same kind of credentials.

Choose OneLake 67 when: you need the metadata too, for example when first loading the table.

### OneLake 12 — Service_GetUserDelegationKey

Gets a user delegation key from which a client signs its own SAS tokens through the Blob interface, not scoped to a catalog table.

Choose OneLake 12 when: you want to sign your own SAS for OneLake paths rather than receive one for a table.

### OneLake 71 — OneLakeIceberg_GetConfiguration

Returns the catalog configuration and the `prefix` needed by every other Iceberg call; it returns no credentials.

Choose OneLake 71 when: you are setting up the catalog connection.
