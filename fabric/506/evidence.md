---
plane: Fabric
spotultra_id: "506"
operation_id: Workspaces_GetGitOutboundPolicy
capability: fabric-networking/communication-policy/get
method: GET
path: /v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/git
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 506 — Workspaces_GetGitOutboundPolicy

## Spec source

`tools/sources/authoring/fabric-networking/actions/communication-policy.json` — the operation located by `"x-spotultra-spotultra-id": "506"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/fabric-networking/actions/communication-policy.json` (spec record)

- "Returns Git Outbound policy for the specified workspace. In cases the workspace restricts outbound policy, a workspace admin needs to allow the use of Git integration on the specified workspace." (`paths["/v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/git"]["get"].summary`, `paths["/v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/git"]["get"].description`)
- Permissions: "The caller must have *viewer* or higher workspace role." (`paths["/v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/git"]["get"].description`)
- Required Delegated Scopes: "Workspace.Read.All or Workspace.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/git"]["get"].description`)
- 429 Too Many Requests: "The service rate limit was exceeded. The server returns a `Retry-After` header indicating, in seconds, how long the client must wait before sending additional requests." (`paths["/v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/git"]["get"].responses["429"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/workspaces/get-git-outbound-policy

- Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
- Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/git`
- Response: 200 OK returns `NetworkRules` — a single `defaultAction` (Allow/Deny). Response carries an `ETag` header.
- Example response: a 200 body holding only the `defaultAction` string (Allow or Deny).
