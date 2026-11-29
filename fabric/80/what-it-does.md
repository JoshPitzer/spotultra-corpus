---
plane: Fabric
spotultra_id: "80"
operation_id: Gateways_AddGatewayRoleAssignment
capability: user-access/gateway-role-assignments/add
method: POST
path: /v1/gateways/{gatewayId}/roleAssignments
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 80 — Gateways_AddGatewayRoleAssignment

## Operation

POST `/v1/gateways/{gatewayId}/roleAssignments` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation grants a new role on a specific data gateway to a principal — a user, a security group, a service principal, or the entire tenant. It is used the first time a principal needs access to that gateway; it does not modify a role a principal already holds. Service principal profiles are not supported as the principal for a gateway role assignment.

The caller supplies the principal to grant access to and the gateway role to give it: `ConnectionCreator` (create connections through the gateway), `ConnectionCreatorWithResharing` (create connections and reshare that ability), or `Admin` (full administrative access). The gateway is identified by its gateway ID in the path.

## What it returns or changes

On success, this adds one new role assignment record on the gateway and returns that record — its own object ID, the principal it names, and the role granted. The response also carries a `Location` header pointing at the URL of the newly created assignment. This is a tenant-state change: the named principal gains the specified access to the gateway going forward.

## Who can call it and at what scope

The effect is scoped to the single gateway named in the path, not tenant-wide: the caller must have *ConnectionCreatorWithResharing* or higher role on that specific gateway. The required delegated scope is `Gateway.ReadWrite.All`. Both user identities and service principal/managed identities are supported.

## Limitations

Service principal profiles are not supported as the principal for gateway role assignments. The service rate limit can be exceeded, in which case a 429 response includes a `Retry-After` header stating how long to wait before retrying. A request missing a required parameter returns a BadRequest error.
