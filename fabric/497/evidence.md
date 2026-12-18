---
plane: Fabric
spotultra_id: "497"
operation_id: Workspaces_SetNetworkCommunicationPolicy
capability: fabric-networking/communication-policy/set
method: PUT
path: /v1/workspaces/{workspaceId}/networking/communicationPolicy
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 497 — Workspaces_SetNetworkCommunicationPolicy

## Spec source

`tools/sources/authoring/fabric-networking/actions/communication-policy.json` — the operation located by `"x-spotultra-spotultra-id": "497"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/fabric-networking/actions/communication-policy.json` (spec record)

- "Sets the networking communication policy for the specified workspace. This API uses the PUT method and overwrites all settings. If only a partial policy is provided in the request body, remaining settings are set to the default values. Always call the Get Network Communication Policy operation first and provide the full policy in the request body." (`paths["/v1/workspaces/{workspaceId}/networking/communicationPolicy"]["put"].summary`, `paths["/v1/workspaces/{workspaceId}/networking/communicationPolicy"]["put"].description`)
- Note: "If `defaultAction` is omitted from the request body, it defaults to `Allow`, which may unintentionally open inbound and outbound network access. Always explicitly specify `defaultAction` in every PUT request body." (`paths["/v1/workspaces/{workspaceId}/networking/communicationPolicy"]["put"].description`)
- Permissions: "The caller must have *admin* workspace role." (`paths["/v1/workspaces/{workspaceId}/networking/communicationPolicy"]["put"].description`)
- Required Delegated Scopes: "Workspace.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/networking/communicationPolicy"]["put"].description`)
- Request Header: optional `If-Match` — "An ETag value. The ETag must be specified in quotes. If provided, the call will succeed only if the resource's ETag matches the provided ETag." (`paths["/v1/workspaces/{workspaceId}/networking/communicationPolicy"]["put"].parameters[2].description`)
- 429 Too Many Requests: "The service rate limit was exceeded. The server returns a `Retry-After` header indicating, in seconds, how long the client must wait before sending additional requests." (`paths["/v1/workspaces/{workspaceId}/networking/communicationPolicy"]["put"].responses["429"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/workspaces/set-network-communication-policy

- Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
- Interface: `PUT https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/networking/communicationPolicy`
- Request Body: `inbound` (InboundRules) and `outbound` (OutboundRules), each carrying a `publicAccessRules.defaultAction` of `Allow` or `Deny`.
- Response: 200 OK with an `ETag` response header, no response body.

## Service behaviour

The spec copy makes `If-Match` optional for this operation and says the Get Network
Communication Policy response (Fabric 496) carries an `ETag` header. On 2026-12-17 (UTC), in a
development tenant, Fabric 496 was called for a workspace whose inbound and outbound default
actions were both `Allow`. It answered 200 with the policy and no `ETag` header. A contract that
requires an ETag from Fabric 496 before this write could therefore never send it, so the contract
declares no `concurrency`, like Fabric 499, 501 and 503, and the PUT is sent without `If-Match`.
