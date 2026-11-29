---
plane: Fabric
spotultra_id: "504"
operation_id: Workspaces_GetOutboundGatewayRules
capability: fabric-networking/communication-policy/get
method: GET
path: /v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/gateways
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 504 — Workspaces_GetOutboundGatewayRules

## 1. Confirming a gateway is approved for outbound use

A data engineer needs to verify that an on-premises data gateway is on a restricted workspace's outbound allow list before relying on it in a pipeline. This operation returns the current gateway rules so they can check the gateway's ID against the list.

## 2. Diagnosing a gateway connection failure

A workspace administrator investigates why a data pipeline suddenly cannot reach an on-premises gateway. Calling this operation shows the workspace's current outbound gateway rules, revealing whether the gateway was removed from the allow list or whether the default action changed.

## 3. Reviewing gateway rules before an update

Before adding a new gateway to the allow list or removing an outdated one, an administrator reads the current outbound gateway rules and their ETag with this operation, since the write operation replaces the full rule set.
