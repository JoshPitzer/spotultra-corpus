---
plane: Fabric
spotultra_id: "502"
operation_id: Workspaces_GetOutboundCloudConnectionRules
capability: fabric-networking/communication-policy/get
method: GET
path: /v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/connections
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 502 — Workspaces_GetOutboundCloudConnectionRules

## Operation

GET `/v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/connections` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the outbound cloud connection rules for one Fabric workspace that has Outbound Access Protection (OAP) enabled. It reports which cloud connection types (such as SQL, LakeHouse, or Web) the workspace may reach outbound, and for connection types that support finer filtering, which specific external hostname patterns or Fabric workspaces are allowed.

Cloud connection rules are returned and enforced only if the workspace's overall network communication policy has its outbound default action set to Deny. If outbound access protection is not enabled on the workspace, this call fails because outbound connections are not being restricted at all.

## What it returns or changes

The response body is a `WorkspaceOutboundConnections` object with a top-level `defaultAction` (Allow or Deny, governing connection types not explicitly listed) and a `rules` array. Each rule entry names a `connectionType`, its own `defaultAction`, and — depending on the connection type's capabilities — either `allowedEndpoints` (a list of hostname patterns, for types like SQL, MySQL, or Web) or `allowedWorkspaces` (a list of workspace IDs, for types such as Lakehouse, Warehouse, FabricSql, and PowerPlatformDataflows). The response also carries an `ETag` header for use in a later conditional update.

## Who can call it and at what scope

Results are scoped to the single workspace identified by the `workspaceId` path parameter — not tenant-wide. The caller must hold *viewer* or higher role in that workspace, with delegated scope `Workspace.Read.All` or `Workspace.ReadWrite.All`. Both user identities and service principal / managed identities are supported.

## Limitations

This call only returns meaningful results, and only succeeds, when Outbound Access Protection is enabled on the workspace (outbound default action set to Deny); otherwise the API fails. The service also enforces a rate limit; if exceeded, it returns HTTP 429 with a `Retry-After` header stating how many seconds to wait before retrying.
