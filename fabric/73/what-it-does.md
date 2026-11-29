---
plane: Fabric
spotultra_id: "73"
operation_id: Gateways_CheckGatewayStatus
capability: gateways/gateways/check-status
method: POST
path: /v1/gateways/{gatewayId}/checkStatus
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 73 — Gateways_CheckGatewayStatus

## Operation

POST `/v1/gateways/{gatewayId}/checkStatus` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation performs a live status check against a specific gateway, identified by its gateway ID in the path. Rather than reading back a stored configuration record, it probes the gateway to determine whether it is currently online and available for use, or offline and unreachable. This applies to on-premises data gateways (including gateway clusters) and virtual network gateways.

The check reports the gateway's current connectivity status (Online or Offline), the version of gateway software running, and whether that version is up to date, has a newer version available, requires an upgrade, or has an unknown upgrade state. When the gateway is offline, or when one or more members of a gateway cluster are encountering a problem, the response also includes error details describing what went wrong.

This is a long-running operation (LRO). A 200 response means the status check completed synchronously and the full gateway status is returned immediately. A 202 response means the check is still in progress; the caller must track completion using the Location and x-ms-operation-id response headers, waiting at least the number of seconds given in Retry-After before polling again.

## What it returns or changes

On a 200 response, the operation returns a GatewayStatusResponse containing: `status` (Online or Offline), `gatewayVersion` (the version string of the gateway), `gatewayUpgradeState` (UpToDate, NewVersionAvailable, UpgradeRequired, or Unknown), and `errorDetails` (an array describing errors when the gateway is offline or when cluster members are encountering problems). On a 202 response, no status body is returned yet; the Location header points to the operation status URL and x-ms-operation-id identifies the operation for tracking. The gatewayId path parameter takes no other inputs and there are no optional request parameters — this is a status probe, not a configuration change to the gateway itself.

## Who can call it and at what scope

Results are scoped to the individual gateway identified by gatewayId, and the caller must have permission for that specific gateway — this is not a tenant-wide operation. It requires the delegated scope Gateway.Read.All or Gateway.ReadWrite.All. Supported Microsoft Entra identities are user accounts, service principals, and managed identities.

## Limitations

The service enforces a rate limit; if exceeded, a 429 response is returned with a Retry-After header indicating how long to wait before retrying. The operation can return EntityNotFound if the gateway does not exist, or InsufficientPermissionsToManageGateway if the caller lacks the necessary permission. As a long-running operation, immediate completion is not guaranteed — callers must be prepared to poll for the result when a 202 is returned.
