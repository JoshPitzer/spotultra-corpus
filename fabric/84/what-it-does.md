---
plane: Fabric
spotultra_id: "84"
operation_id: Gateways_ShutdownGateway
capability: gateways/gateways/shutdown
method: POST
path: /v1/gateways/{gatewayId}/shutdown
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 84 — Gateways_ShutdownGateway

## Operation

POST `/v1/gateways/{gatewayId}/shutdown` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation shuts down a specific gateway identified by its ID. It is a disruptive, state-changing action: it takes a running gateway offline rather than modifying its configuration or removing its record. The gateway resource itself is not deleted — its entry continues to exist, but it stops running until it is restarted or otherwise brought back online.

The shutdown is limited to vnet data gateways. Calling this operation against an on-premises data gateway is rejected by the service with the error code UnsupportedGatewayType, since on-premises gateways are not supported by this action.

This is a long running operation (LRO). Depending on how quickly the shutdown completes, the service either finishes it synchronously and confirms success immediately, or accepts the request and continues the shutdown in the background, requiring the caller to track progress separately.

## What it returns or changes

The only input is the gatewayId path parameter identifying which gateway to shut down; there is no request body and no optional parameters to adjust behavior.

On success, the operation changes the target gateway's running state to shut down / offline. A 200 response means the shutdown completed synchronously and no further action is needed. A 202 response means the shutdown was accepted and is still in progress; the response includes a Location header (a URI to poll for job status), an x-ms-operation-id header (the ID to use for tracking the long running operation), and a Retry-After header (seconds to wait before polling again). No response body/schema is defined for either success status.

## Who can call it and at what scope

This operation is scoped to the specific gateway identified by gatewayId, not tenant-wide — but the caller must hold admin permission on that particular gateway to invoke it. The required delegated scope is Gateway.ReadWrite.All. Supported Microsoft Entra identities are: user (yes), and service principal and managed identities (yes).

## Limitations

This operation is only supported for vnet data gateway; calling it against an on-premises data gateway returns the error UnsupportedGatewayType. Other documented error conditions are EntityNotFound (the gateway could not be found) and InsufficientPermissionsToManageGateway (the caller lacks admin permission on the gateway). A 429 response indicates the service rate limit was exceeded, with a Retry-After header indicating how long to wait before retrying. No pagination applies, as this is a single-resource write action. No preview/beta flag or plan restriction is stated.
