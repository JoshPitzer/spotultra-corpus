---
plane: Fabric
spotultra_id: "16"
operation_id: Connections_CreateConnection
capability: connections/connections/create
method: POST
path: /v1/connections
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 16 — Connections_CreateConnection

## Operation

POST `/v1/connections` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation creates a new connection: a stored endpoint-and-credential object that Fabric and Power BI items later bind to in order to reach an external data source. The caller supplies the connectivity type (cloud, on-premises gateway, virtual network gateway, or streaming virtual network gateway), a display name, the connection details (the creation method and its parameters, describing what kind of data source it points to), and the credential details used to authenticate to that source. Credentials can be supplied inline or, to avoid sending secrets in the clear, encrypted first — see Microsoft's guidance on configuring credentials programmatically.

Gateway-connected requests (on-premises, virtual network, and streaming virtual network gateway) additionally require the ID of the gateway the connection is created under.

## What it returns or changes

This is a write operation: it creates a new connection in the tenant. On success (201 Created) it returns the newly created connection, including its generated `id`, `gatewayId` (the gateway the connection goes through; for a cloud connection it is the virtual gateway's ID), `displayName`, `connectivityType`, `connectionDetails`, `privacyLevel`, `credentialDetails`, `myRole`, and a `connectionRecency.createdDateTime` timestamp. Both `ShareableCloud` and `PersonalCloud` responses can include the optional flags `allowConnectionUsageInGateway` and `allowUsageInUserControlledCode`. The `privacyLevel` defaults to 'Organizational' when not supplied.

## Who can call it and at what scope

The created connection is caller-scoped in the sense that it is created by and under the calling identity, though whether it can later be shared depends on its connectivity type and privacy level. If creating a gateway connection, the caller must have permission for that gateway. Service principals must additionally have permission granted by a Fabric administrator to create connections. The required delegated scope is Connection.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

For cloud creation, use `ShareableCloud`. The create request does not support `PersonalCloud`, even though the shared response schema describes it. A 429 response includes a `Retry-After` header. Creation fails with DuplicateConnectionName if the display name is already in use, InvalidConnectionDetails or InvalidCredentialDetails if those inputs are malformed, IncorrectCredentials if the supplied credentials cannot establish the connection, or CreateGatewayConnectionFailed if the gateway connection itself fails to be created.
