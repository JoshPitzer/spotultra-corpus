---
plane: Fabric
spotultra_id: "505"
operation_id: Workspaces_SetOutboundGatewayRules
capability: fabric-networking/communication-policy/set
method: PUT
path: /v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/gateways
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 505 — Workspaces_SetOutboundGatewayRules

## Operation

PUT `/v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/gateways` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation sets the outbound gateway rules for one Fabric workspace, letting a workspace administrator define, replace, or override which on-premises or VNet data gateways the workspace is allowed to reach outbound. The call overwrites the entire gateway allow list with the object supplied in the request body, so the documentation instructs callers to read the current rules first and submit the complete set back.

These rules only take effect when the workspace's overall network communication policy has its outbound default action set to Deny, enabling Outbound Access Protection (OAP); otherwise the call fails because outbound connections are not restricted. If `defaultAction` is left out of the request body, it defaults to `Allow`, which can unintentionally permit all outbound gateway connections not covered by a specific allow entry.

## What it returns or changes

The request body sets a top-level `defaultAction` (Allow or Deny, governing gateways not explicitly listed) and an `allowedGateways` array, each entry giving the `id` of a permitted gateway. Submitting the call replaces the workspace's complete outbound gateway configuration. On success it returns HTTP 200 with a new `ETag` header.

## Who can call it and at what scope

Effects are scoped to the single workspace identified by the `workspaceId` path parameter — not tenant-wide. The caller must hold *admin* workspace role, with delegated scope `Workspace.ReadWrite.All`. Both user identities and service principal / managed identities are supported.

## Limitations

This call fails unless Outbound Access Protection is already enabled on the workspace (outbound default action set to Deny). Omitting `defaultAction` from the request body silently defaults to `Allow`. The service also enforces a rate limit; if exceeded, it returns HTTP 429 with a `Retry-After` header stating how many seconds to wait before retrying.
