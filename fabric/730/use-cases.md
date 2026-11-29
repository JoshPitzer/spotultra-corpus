---
plane: Fabric
spotultra_id: "730"
operation_id: Workspaces_SetInboundExternalDataSharesPolicy
capability: fabric-networking/communication-policy/set-inbound-external-data-shares-policy
method: PUT
path: /v1/workspaces/{workspaceId}/networking/communicationPolicy/inbound/externalDataShares
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---
# Fabric 730 — Workspaces_SetInboundExternalDataSharesPolicy

## 1. Allowing External Data Shares to reach a network-restricted workspace

A workspace administrator enables the bypass policy so that External Data Shares traffic can
reach a workspace that otherwise restricts inbound network traffic, since the two features would
otherwise conflict.
