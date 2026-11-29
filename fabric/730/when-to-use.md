---
plane: Fabric
spotultra_id: "730"
operation_id: Workspaces_SetInboundExternalDataSharesPolicy
capability: fabric-networking/communication-policy/set-inbound-external-data-shares-policy
method: PUT
path: /v1/workspaces/{workspaceId}/networking/communicationPolicy/inbound/externalDataShares
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---
# Fabric 730 — Workspaces_SetInboundExternalDataSharesPolicy

## Use this when

- You want to allow or deny External Data Shares from bypassing a workspace's inbound networking restrictions.
- You have the current policy's `ETag` if the workspace requires concurrency control.
