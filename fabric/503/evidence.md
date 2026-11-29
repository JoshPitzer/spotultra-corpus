---
plane: Fabric
spotultra_id: "503"
operation_id: Workspaces_SetOutboundCloudConnectionRules
capability: fabric-networking/communication-policy/set
method: PUT
path: /v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/connections
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 503 — Workspaces_SetOutboundCloudConnectionRules

## Spec source

`tools/sources/authoring/fabric-networking/actions/communication-policy.json` — the operation located by `"x-spotultra-spotultra-id": "503"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/fabric-networking/actions/communication-policy.json` (spec record)

- "Sets the outbound access protection cloud connection rules for the workspace. This API enables workspace administrators to set a collection of outbound network communication rules that control which cloud connection types and, where applicable, their external endpoints/workspaces are allowed from the workspace." (`paths["/v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/connections"]["put"].summary`, `paths["/v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/connections"]["put"].description`)
- Note: "Outbound access protection rules are only enforced if the workspace's network communication policy has `outbound.publicAccessRules.defaultAction` set to `Deny`. If OAP is not enabled on the workspace, the API fails because outbound connections are not restricted." (`paths["/v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/connections"]["put"].description`)
- Note: "This API uses the PUT method and overwrites all outbound access connections for the workspace. Always call the Get Outbound Cloud Connection Rules operation first and provide the full policy in the request body." (`paths["/v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/connections"]["put"].description`)
- Note: "If `defaultAction` is omitted from the request body, it defaults to `Allow`, which may unintentionally permit all outbound cloud connections. Always explicitly specify `defaultAction` in every PUT request body." (`paths["/v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/connections"]["put"].description`)
- Permissions: "The caller must have *admin* workspace role." (`paths["/v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/connections"]["put"].description`)
- Required Delegated Scopes: "Workspace.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/connections"]["put"].description`)
- 429 Too Many Requests: "The service rate limit was exceeded. The server returns a `Retry-After` header indicating, in seconds, how long the client must wait before sending additional requests." (`paths["/v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/connections"]["put"].responses["429"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/workspaces/set-outbound-cloud-connection-rules

- Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
- Interface: `PUT https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/networking/communicationPolicy/outbound/connections`
- Request Body: `defaultAction` (ConnectionAccessActionType) and `rules` (`OutboundConnectionRule[]`), each rule with `connectionType`, its own `defaultAction`, and `allowedEndpoints` or `allowedWorkspaces` as applicable.
- Response: 200 OK with an `ETag` response header.
