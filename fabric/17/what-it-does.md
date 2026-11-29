---
plane: Fabric
spotultra_id: "17"
operation_id: Connections_ListSupportedConnectionTypes
capability: connections/supported-connection-types/list
method: GET
path: /v1/connections/supportedConnectionTypes
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 17 — Connections_ListSupportedConnectionTypes

## Operation

GET `/v1/connections/supportedConnectionTypes` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation lists the connection types that Microsoft Fabric supports for creating connections — for example, connection types such as SQL. By default it lists the connection types supported in the cloud; passing an optional `gatewayId` restricts the list to the connection types supported through that specific on-premises data gateway instead. It does not create, modify, or delete a connection — it only reports which types of connections are available to build.

Two optional query parameters shape what comes back: `showAllCreationMethods` controls whether the response includes every creation method for a connection type or only the recommended ones, and `continuationToken` retrieves the next page of results for a listing that spans multiple pages.

## What it returns or changes

On success, it returns a `ListSupportedConnectionTypesResponse` with a `value` array of `ConnectionCreationMetadata` entries, one per supported connection type. Each entry gives the connection `type`'s name, its `creationMethods` (each with a name and its own list of typed, possibly-required parameters), the `supportedCredentialTypes` and `supportedConnectionEncryptionTypes` it accepts, whether it `supportsSkipTestConnection`, and which credential types it supports specifically for use in user-controlled code such as a notebook. When more results remain, the response also carries a `continuationToken` and `continuationUri` for retrieving the next page; both are omitted once there are no more records. This is a read: nothing in the tenant changes as a result of calling it.

## Who can call it and at what scope

Results reflect Fabric's globally supported connection types (or, when `gatewayId` is supplied, that gateway's supported types) rather than anything scoped to a particular workspace — the operation itself does not filter by the caller's own resources. It requires the `Connection.Read.All` or `Connection.ReadWrite.All` delegated scope, and if a `gatewayId` is supplied the caller must additionally have permission for that gateway. Both user identities and service principal or managed identities are supported for this call.

## Limitations

The service enforces a rate limit: if exceeded, the API returns a 429 Too Many Requests response with a `Retry-After` header indicating, in seconds, how long to wait before retrying. Results are paginated via `continuationToken`/`continuationUri` when the full list doesn't fit in one response.
