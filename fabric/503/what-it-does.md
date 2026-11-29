---
plane: Fabric
spotultra_id: "503"
operation_id: Workspaces_SetOutboundCloudConnectionRules
capability: fabric-networking/communication-policy/set
method: PUT
path: /v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/connections
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 503 — Workspaces_SetOutboundCloudConnectionRules

## Operation

PUT `/v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/connections` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation sets the outbound access protection cloud connection rules for one Fabric workspace, letting a workspace administrator control which cloud connection types the workspace may reach outbound and, for connection types that support finer filtering, which specific external hostname patterns or Fabric workspaces are allowed. The call overwrites the entire outbound connection configuration with the object supplied in the request body, so the documentation instructs callers to read the current rules first and submit the complete set back.

These rules only take effect when the workspace's overall network communication policy has its outbound default action set to Deny, enabling Outbound Access Protection (OAP); otherwise the call fails because outbound connections are not restricted. If `defaultAction` is left out of the request body, it defaults to `Allow`, which can unintentionally permit all outbound cloud connections not covered by a specific rule.

## What it returns or changes

The request body sets a top-level `defaultAction` (Allow or Deny, governing connection types not explicitly listed) and a `rules` array. Each rule names a `connectionType`, its own `defaultAction`, and — depending on the connection type — `allowedEndpoints` (hostname patterns) or `allowedWorkspaces` (workspace IDs). Submitting the call replaces the workspace's complete outbound cloud connection configuration. On success it returns HTTP 200 with a new `ETag` header.

## Who can call it and at what scope

Effects are scoped to the single workspace identified by the `workspaceId` path parameter — not tenant-wide. The caller must hold *admin* workspace role, with delegated scope `Workspace.ReadWrite.All`. Both user identities and service principal / managed identities are supported.

## Limitations

This call fails unless Outbound Access Protection is already enabled on the workspace (outbound default action set to Deny). Omitting `defaultAction` from the request body silently defaults to `Allow`. The service also enforces a rate limit; if exceeded, it returns HTTP 429 with a `Retry-After` header stating how many seconds to wait before retrying.
