---
plane: Fabric
spotultra_id: "77"
operation_id: Gateways_CheckGatewayMemberStatus
capability: gateways/gateway-members/check-status
method: POST
path: /v1/gateways/{gatewayId}/members/{gatewayMemberId}/checkStatus
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 77 — Gateways_CheckGatewayMemberStatus

## Use this when

- You need to know right now whether a specific gateway member is online or offline.
- A connection routed through a gateway member is failing and you want to confirm whether the member itself is reachable.
- You want to check whether a gateway member needs a version upgrade, or is already up to date.
- You're troubleshooting an outage and need the live error details explaining why a gateway member is offline.
- You want to confirm a gateway member has come back online after a restart or network fix.
