---
plane: Fabric
spotultra_id: "724"
operation_id: Workspaces_GetInboundExternalDataSharesPolicy
capability: fabric-networking/communication-policy/get-inbound-external-data-shares-policy
method: GET
path: /v1/workspaces/{workspaceId}/networking/communicationPolicy/inbound/externalDataShares
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---
# Fabric 724 — Workspaces_GetInboundExternalDataSharesPolicy

## Use this when

- You want to see whether External Data Shares can currently bypass a workspace's inbound networking restrictions.
- You need the current `ETag` before calling the set operation.
