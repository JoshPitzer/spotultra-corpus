---
plane: Fabric
spotultra_id: "84"
operation_id: Gateways_ShutdownGateway
capability: gateways/gateways/shutdown
method: POST
path: /v1/gateways/{gatewayId}/shutdown
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 84 — Gateways_ShutdownGateway

## 1. Planned maintenance window

An administrator needs to perform maintenance on the network infrastructure behind a vnet data gateway and wants to make sure no traffic is flowing through it beforehand. Shutting the gateway down cleanly stops it from running for the duration of the maintenance, without deleting the gateway resource or its configuration, so it can be restarted afterward.

## 2. Cost or resource control

A team notices a vnet data gateway is no longer actively needed for the current workload but may be needed again later, so deleting it outright isn't desirable. Shutting it down stops it from consuming resources while running, while preserving the resource record for quick reactivation when the need returns.

## 3. Automated incident response

A monitoring system detects unusual behavior tied to a specific vnet gateway and an automated workflow, running under a service principal with admin permission on that gateway, needs to immediately stop it from operating. This operation lets the automation halt the gateway's running state as a fast, targeted containment step, using the LRO tracking headers to confirm when the shutdown has completed.
