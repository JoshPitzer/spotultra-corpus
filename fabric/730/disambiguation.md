---
plane: Fabric
spotultra_id: "730"
operation_id: Workspaces_SetInboundExternalDataSharesPolicy
capability: fabric-networking/communication-policy/set-inbound-external-data-shares-policy
method: PUT
path: /v1/workspaces/{workspaceId}/networking/communicationPolicy/inbound/externalDataShares
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---
# Fabric 730 — Workspaces_SetInboundExternalDataSharesPolicy

## Commonly confused with

### Fabric 724 — Workspaces_GetInboundExternalDataSharesPolicy

This operation changes the policy; sibling Fabric 724 only reads the current value.

Choose Fabric 724 when: you only want to check the current policy.
Choose this operation when: you are changing whether External Data Shares can bypass inbound restrictions.
