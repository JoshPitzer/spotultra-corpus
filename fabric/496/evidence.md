---
plane: Fabric
spotultra_id: "496"
operation_id: Workspaces_GetNetworkCommunicationPolicy
capability: fabric-networking/communication-policy/get
method: GET
path: /v1/workspaces/{workspaceId}/networking/communicationPolicy
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 496 — Workspaces_GetNetworkCommunicationPolicy

## Spec source

`tools/sources/authoring/fabric-networking/actions/communication-policy.json` — the operation located by `"x-spotultra-spotultra-id": "496"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/fabric-networking/actions/communication-policy.json` (spec record)

- "Returns the networking communication policy for the specified workspace." (`paths["/v1/workspaces/{workspaceId}/networking/communicationPolicy"]["get"].summary`)
- Permissions: "The caller must have *viewer* or higher workspace role." (`paths["/v1/workspaces/{workspaceId}/networking/communicationPolicy"]["get"].description`)
- Required Delegated Scopes: "Workspace.Read.All or Workspace.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/networking/communicationPolicy"]["get"].description`)
- 429 Too Many Requests: "The service rate limit was exceeded. The server returns a `Retry-After` header indicating, in seconds, how long the client must wait before sending additional requests." (`paths["/v1/workspaces/{workspaceId}/networking/communicationPolicy"]["get"].responses["429"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/workspaces/get-network-communication-policy

- Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
- Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/networking/communicationPolicy`
- Response: 200 OK returns a `WorkspaceNetworkingCommunicationPolicy` object with `inbound` and `outbound` properties, each holding a `publicAccessRules.defaultAction` of `Allow` or `Deny`, plus an `ETag` response header.
- Example response: an object with `inbound.publicAccessRules.defaultAction` and `outbound.publicAccessRules.defaultAction`, each an optional string of `Allow` or `Deny`, which can differ between the two directions.
