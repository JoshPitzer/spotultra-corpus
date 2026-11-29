---
plane: Fabric
spotultra_id: "79"
operation_id: Gateways_ListGatewayRoleAssignments
capability: user-access/gateway-role-assignments/list
method: GET
path: /v1/gateways/{gatewayId}/roleAssignments
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 79 — Gateways_ListGatewayRoleAssignments

## Operation

GET `/v1/gateways/{gatewayId}/roleAssignments` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns every role assignment currently held on one specific on-premises or virtual network data gateway, identified by its gateway ID in the path. Each entry names a principal — a user, a security group, a service principal, a service principal profile, or the entire tenant — and the role that principal holds on that gateway.

The result is a flat list of current assignments; it does not describe how each principal came to hold its role. The call is read-only and supports pagination, so a gateway with many assignments can be retrieved page by page using a continuation token.

## What it returns or changes

Each returned assignment carries the assignment's own object ID, the assigned principal (with its ID, display name, and type), and the gateway role held — `ConnectionCreator`, `ConnectionCreatorWithResharing`, or `Admin`. When more assignments remain than fit in one page, the response includes a `continuationToken` and `continuationUri` for fetching the next page; the optional `continuationToken` query parameter is used to request that next page. Nothing on the gateway is changed by this call.

## Who can call it and at what scope

Results are scoped to the single gateway named in the path, not tenant-wide: the caller must have *ConnectionCreator* or higher role on that specific gateway. The required delegated scope is `Gateway.Read.All` or `Gateway.ReadWrite.All`. Both user identities and service principal/managed identities are supported.

## Limitations

The service rate limit can be exceeded, in which case a 429 response includes a `Retry-After` header stating how long to wait before retrying. The response supports pagination via `continuationToken`. No other limitations are stated.
