---
plane: Fabric
spotultra_id: "73"
operation_id: Gateways_CheckGatewayStatus
capability: gateways/gateways/check-status
method: POST
path: /v1/gateways/{gatewayId}/checkStatus
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 73 — Gateways_CheckGatewayStatus

## 1. Diagnosing a failed data refresh

A scheduled refresh that depends on an on-premises data gateway starts failing, and the person supporting it needs to rule out the gateway as the cause before digging into the data source or the refresh definition itself. Checking the gateway's live status quickly confirms whether it is online or offline, and if offline, surfaces the error details explaining why — saving time versus guessing at the cause.

## 2. Confirming a gateway cluster member is misbehaving

A gateway cluster appears to work most of the time but occasionally causes random request errors. The administrator checks the gateway's status and finds it reports Online overall, but the errorDetails array reveals that a specific cluster member is disabled or unreachable, pointing them directly at the member that needs attention.

## 3. Verifying upgrade posture before making changes

Before relying on a gateway for a new workload, someone wants to know whether it is running a current version or needs an upgrade. Checking the gateway's status returns the current gatewayVersion and gatewayUpgradeState, letting them decide whether to proceed or to prompt an upgrade first.
