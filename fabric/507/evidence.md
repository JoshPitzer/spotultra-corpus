---
plane: Fabric
spotultra_id: "507"
operation_id: Workspaces_SetGitOutboundPolicy
capability: fabric-networking/communication-policy/set
method: PUT
path: /v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/git
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 507 — Workspaces_SetGitOutboundPolicy

## Spec source

`tools/sources/authoring/fabric-networking/actions/communication-policy.json` — the operation located by `"x-spotultra-spotultra-id": "507"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/fabric-networking/actions/communication-policy.json` (spec record)

- "Sets Git Outbound policy for the specified workspace, when Outbound policy is set to 'Deny'. This API uses the PUT method and overwrites all settings. When the workspace restricts outbound policy, a workspace admin needs to allow the use of Git integration on the specified workspace. When there's no outbound restriction on the workspace, changing this property will fail and will not impact the Git integration setting. Always call the Get Git Outbound Policy operation first and provide the full policy in the request body." (`paths["/v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/git"]["put"].summary`, `paths["/v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/git"]["put"].description`)
- Note: "If `defaultAction` is omitted from the request body, it defaults to `Allow`, which may unintentionally permit Git integration when outbound access should be restricted. Always explicitly specify `defaultAction` in every PUT request body." (`paths["/v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/git"]["put"].description`)
- Permissions: "The caller must have *admin* workspace role." (`paths["/v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/git"]["put"].description`)
- Required Delegated Scopes: "Workspace.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/git"]["put"].description`)
- Request Header: optional `If-Match` — "An ETag value. The ETag must be specified in quotes. If provided, the call will succeed only if the resource's ETag matches the provided ETag." (`paths["/v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/git"]["put"].parameters[2].description`)
- 429 Too Many Requests: "The service rate limit was exceeded. The server returns a `Retry-After` header indicating, in seconds, how long the client must wait before sending additional requests." (`paths["/v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/git"]["put"].responses["429"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/workspaces/set-git-outbound-policy

- Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
- Interface: `PUT https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/git`
- Request Body: `defaultAction` (NetworkAccessRule) — Allow or Deny.
- Response: 200 OK with an `ETag` response header.
