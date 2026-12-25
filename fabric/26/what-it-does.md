---
plane: Fabric
spotultra_id: "26"
operation_id: Connections_TestConnection
capability: connections/connections/test
method: POST
path: /v1/connections/{connectionId}/testConnection
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 26 — Connections_TestConnection

## Operation

POST `/v1/connections/{connectionId}/testConnection` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation actively tests whether a specific connection, identified by its `connectionId`, can currently reach its data source using its stored credentials and configuration. Rather than reading the connection's saved settings, it exercises them live and reports whether the connection is online or offline. This API supports long-running operations: because reaching out to the underlying data source can take time, the call may return immediately with a status, or it may return a 202 Accepted response that must be polled to completion. Connections that route through a streaming virtual network gateway are not supported by this test.

## What it returns or changes

The response is a `ConnectionStatusResponse` with a `status` of either Online or Offline, and, when offline, an `errors` array of error codes and messages explaining why the connection could not be reached (for example, a missing gateway container or incorrect credentials). If the request is accepted as a long-running operation (202), the response instead carries a `Location` header, an `x-ms-operation-id`, and a `Retry-After` header for polling the eventual result. This operation does not change the connection's stored configuration; it only reports on its current reachability.

## Who can call it and at what scope

The check is scoped to the single connection identified by `connectionId`, not tenant-wide. The caller needs permission to read the connection, or admin permission for the gateway that hosts it. The required delegated scopes are Connection.Read.All or Connection.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

Connections that route through a streaming virtual network gateway (`connectivityType` = `StreamingVirtualNetworkGateway`) are not supported. Beyond that, a 429 response includes a `Retry-After` header. The call fails with EntityNotFound if the connection doesn't exist, InsufficientPermissionsToManageConnection if the caller lacks the required permission, or IncorrectCredentials if the stored credentials fail to establish the connection.
