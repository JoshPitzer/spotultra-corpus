---
plane: Fabric
spotultra_id: "73"
operation_id: Gateways_CheckGatewayStatus
capability: gateways/gateways/check-status
method: POST
path: /v1/gateways/{gatewayId}/checkStatus
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 73 — Gateways_CheckGatewayStatus

## Use this when

- You want to know right now whether a specific gateway is actually online and reachable, not just what its stored configuration says.
- A data refresh or connection through a gateway is failing and you need to confirm whether the gateway itself is offline before troubleshooting further.
- You need to check whether a gateway cluster has a member that is encountering an error, so you can see the error details behind the failure.
- You want to find out whether a gateway is running an outdated version and whether an upgrade is available or required.
- You're building a health dashboard or monitoring routine that polls a gateway's live connectivity status on a schedule.
- You need to confirm a gateway has come back online after maintenance, a restart, or a network change.
- You're diagnosing intermittent connectivity issues and want the current status plus any associated error codes for a gateway or its cluster members.
