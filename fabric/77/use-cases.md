---
plane: Fabric
spotultra_id: "77"
operation_id: Gateways_CheckGatewayMemberStatus
capability: gateways/gateway-members/check-status
method: POST
path: /v1/gateways/{gatewayId}/members/{gatewayMemberId}/checkStatus
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 77 — Gateways_CheckGatewayMemberStatus

## 1. Troubleshooting a failing data refresh

A scheduled refresh that routes through an on-premises gateway member starts failing, and an administrator suspects the gateway machine itself has gone offline. Checking that member's status confirms whether it's `Online` or `Offline` and, if offline, returns error details explaining why.

## 2. Confirming a gateway member is up to date

Before relying on a gateway member for a critical connection, an administrator wants to make sure it doesn't need a software upgrade. Checking the member's status returns its `gatewayVersion` and `gatewayUpgradeState`, showing whether it's `UpToDate` or needs attention.

## 3. Verifying recovery after a restart

After restarting a machine hosting a gateway member that had gone offline, an administrator wants to confirm it has reconnected successfully. Checking the member's status again shows whether it now reports `Online`.
