---
plane: Fabric
spotultra_id: "20"
operation_id: Connections_UpdateConnection
capability: connections/connections/update
method: PATCH
path: /v1/connections/{connectionId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 20 — Connections_UpdateConnection

## Operation

PATCH `/v1/connections/{connectionId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation updates an existing connection, identified by its `connectionId`, in place. It's a partial update: the caller supplies the connection's `connectivityType` along with only the fields that should change — the display name, credentials, privacy level, or (for cloud and personal-cloud connections) whether the connection can be used with an on-premises or VNet data gateway. Anything not supplied is left as it was. Credential updates can be encrypted before sending — see Microsoft's guidance on configuring credentials programmatically.

## What it returns or changes

This is a write operation: it modifies the specified connection's stored properties. On success (200 OK) it returns the updated connection object, including its `id`, `displayName`, `gatewayId` (the gateway the connection goes through; for a cloud connection it is the virtual gateway's ID), `connectivityType`, `connectionDetails`, `privacyLevel`, `credentialDetails`, `connectionRecency`, and `myRole`. A `ShareableCloud` connection also returns `allowConnectionUsageInGateway` and `allowUsageInUserControlledCode`, and a `PersonalCloud` connection returns `allowConnectionUsageInGateway`, so the caller can confirm a change to the gateway setting took effect. `allowUsageInUserControlledCode` is only reported here: the update request has no member to change it.

## Who can call it and at what scope

The change is scoped to the single connection identified by `connectionId`, not tenant-wide. The caller must have permission for the connection itself, or admin permission for the gateway the connection uses. The required delegated scope is Connection.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

None stated beyond standard rate limiting: a 429 response includes a `Retry-After` header. The call fails with EntityNotFound if the connection doesn't exist, InsufficientPermissionsToManageConnection if the caller lacks the required permission, DuplicateConnectionName if the new display name is already in use, IncorrectCredentials if the supplied credentials can't establish the connection, or UpdateGatewayConnectionFailed if the gateway-side update fails.
