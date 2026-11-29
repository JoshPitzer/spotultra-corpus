---
plane: Fabric
spotultra_id: "502"
operation_id: Workspaces_GetOutboundCloudConnectionRules
capability: fabric-networking/communication-policy/get
method: GET
path: /v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/connections
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 502 — Workspaces_GetOutboundCloudConnectionRules

## Spec source

`tools/sources/authoring/fabric-networking/actions/communication-policy.json` — the operation located by `"x-spotultra-spotultra-id": "502"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/fabric-networking/actions/communication-policy.json` (spec record)

- "Returns the cloud connection rules for the workspace enabled with Outbound Access Protection (OAP). This API helps workspace administrators view the effective outbound network communication policies enforced for cloud connections. Cloud connection rules are returned and applied only if the workspace's network communication policy has `outbound.publicAccessRules.defaultAction` set to `Deny`. If OAP is not enabled for the workspace, the API fails because outbound connections are not being restricted." (`paths["/v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/connections"]["get"].summary`, `paths["/v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/connections"]["get"].description`)
- Permissions: "The caller must have *viewer* or higher workspace role." (`paths["/v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/connections"]["get"].description`)
- Required Delegated Scopes: "Workspace.Read.All or Workspace.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/connections"]["get"].description`)
- 429 Too Many Requests: "The service rate limit was exceeded. The server returns a `Retry-After` header indicating, in seconds, how long the client must wait before sending additional requests." (`paths["/v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/connections"]["get"].responses["429"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/workspaces/get-outbound-cloud-connection-rules

- Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
- Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/connections`
- Response: 200 OK returns `WorkspaceOutboundConnections` — a `defaultAction` (Allow/Deny) plus a `rules` array of `OutboundConnectionRule` entries, each with an always-present `connectionType` string, its own `defaultAction`, and either `allowedEndpoints` (`hostnamePattern` entries, for connection types supporting endpoint-based filtering) or `allowedWorkspaces` (`workspaceId` uuid entries, for types like Lakehouse, Warehouse, FabricSql, and PowerPlatformDataflows that support workspace-based filtering). Response carries an `ETag` header.
- Example response: a 200 body with a top-level `defaultAction` and a `rules` array whose entries each carry a `connectionType` and their own `defaultAction`, plus `allowedEndpoints` (`hostnamePattern` strings) for an endpoint-filtered type, `allowedWorkspaces` (`workspaceId` uuids) for a workspace-filtered type, or neither list when the rule only sets its `defaultAction`.
