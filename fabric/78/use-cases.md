---
plane: Fabric
spotultra_id: "78"
operation_id: Gateways_RestartGateway
capability: gateways/gateways/restart
method: POST
path: /v1/gateways/{gatewayId}/restart
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 78 — Gateways_RestartGateway

## 1. Clearing a stuck vnet gateway after failed refreshes

A team notices that scheduled dataset refreshes routed through their vnet data gateway have started timing out or failing with connectivity errors, even though the source systems are healthy. Rather than deleting and recreating the gateway, they trigger a restart to cycle the gateway process and clear whatever transient state was causing the failures. This operation is the right call because it re-establishes the gateway's connection cleanly without losing the gateway's identity or configuration.

## 2. Applying gateway-side changes after a network reconfiguration

An administrator has updated network settings that the vnet gateway depends on and wants those changes to take full effect. Restarting the gateway ensures the running process picks up the new network state rather than continuing to operate on stale connection information. This operation is the right call because it forces a clean restart of the gateway's connectivity without requiring the gateway to be deleted and rebuilt.

## 3. Automated recovery in a monitoring workflow

An automated monitoring system detects that a vnet gateway has become unresponsive and, as part of a remediation script, calls this operation using a service principal to restart the gateway automatically, then polls the returned operation status until the restart completes. This operation is the right call because it supports service principal and managed identity callers and returns the tracking information needed to confirm the restart finished successfully.
