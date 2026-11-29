---
plane: Fabric
spotultra_id: "724"
operation_id: Workspaces_GetInboundExternalDataSharesPolicy
capability: fabric-networking/communication-policy/get-inbound-external-data-shares-policy
method: GET
path: /v1/workspaces/{workspaceId}/networking/communicationPolicy/inbound/externalDataShares
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---
# Fabric 724 — Workspaces_GetInboundExternalDataSharesPolicy

## 1. Auditing a workspace's inbound networking bypass configuration

A network security reviewer checks whether a workspace's inbound networking restrictions
currently allow External Data Shares traffic to bypass them, as part of a security review.
