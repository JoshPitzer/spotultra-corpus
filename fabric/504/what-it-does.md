---
plane: Fabric
spotultra_id: "504"
operation_id: Workspaces_GetOutboundGatewayRules
capability: fabric-networking/communication-policy/get
method: GET
path: /v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/gateways
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 504 — Workspaces_GetOutboundGatewayRules

## Operation

GET `/v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/gateways` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the outbound gateway rules for one Fabric workspace that has Outbound Access Protection (OAP) enabled. It reports which on-premises or VNet data gateways the workspace is currently permitted to reach outbound, helping a workspace administrator view the effective gateway allow list.

Gateway rules are returned and enforced only if the workspace's overall network communication policy has its outbound default action set to Deny. If outbound access protection is not enabled on the workspace, this call fails because outbound connections are not being restricted at all.

## What it returns or changes

The response body is a `WorkspaceOutboundGateways` object with a top-level `defaultAction` (Allow or Deny, governing gateways not explicitly listed) and an `allowedGateways` array, each entry giving the `id` of a permitted gateway. The response also carries an `ETag` header for use in a later conditional update.

## Who can call it and at what scope

Results are scoped to the single workspace identified by the `workspaceId` path parameter — not tenant-wide. The caller must hold *viewer* or higher role in that workspace, with delegated scope `Workspace.Read.All` or `Workspace.ReadWrite.All`. Both user identities and service principal / managed identities are supported.

## Limitations

This call only returns meaningful results, and only succeeds, when Outbound Access Protection is enabled on the workspace (outbound default action set to Deny); otherwise the API fails. The service also enforces a rate limit; if exceeded, it returns HTTP 429 with a `Retry-After` header stating how many seconds to wait before retrying.
