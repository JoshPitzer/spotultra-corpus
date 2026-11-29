---
plane: Fabric
spotultra_id: "724"
operation_id: Workspaces_GetInboundExternalDataSharesPolicy
capability: fabric-networking/communication-policy/get-inbound-external-data-shares-policy
method: GET
path: /v1/workspaces/{workspaceId}/networking/communicationPolicy/inbound/externalDataShares
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---
# Fabric 724 — Workspaces_GetInboundExternalDataSharesPolicy

## Commonly confused with

### Fabric 730 — Workspaces_SetInboundExternalDataSharesPolicy

This operation only reads the current policy; sibling Fabric 730 changes it.

Choose Fabric 730 when: you are changing the policy, not just checking it.
Choose this operation when: you only want to see the current policy value.
