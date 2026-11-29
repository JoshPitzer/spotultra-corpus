---
plane: Fabric
spotultra_id: "314"
operation_id: Git_GetMyGitCredentials
capability: deployment-lifecycle/git-credentials/get
method: GET
path: /v1/workspaces/{workspaceId}/git/myGitCredentials
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 314 — Git_GetMyGitCredentials

## Spec source

`tools/sources/authoring/deployment-lifecycle/actions/git-credentials.json` — the operation located by `"x-spotultra-spotultra-id": "314"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/deployment-lifecycle/actions/git-credentials.json` (spec record)

Permissions: the caller must have a contributor or higher workspace role. (`paths["/v1/workspaces/{workspaceId}/git/myGitCredentials"]["get"].description`)
Required Delegated Scopes: Workspace.Read.All or Workspace.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/git/myGitCredentials"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/git/get-my-git-credentials

Returns the user's Git credentials configuration details. Indicates how the user's credentials are obtained for accessing the relevant Git provider, automatically or through configured connection. If the user's credentials aren't configured, go to the Update My Git Credentials API.
Microsoft Entra supported identities: User — Yes. Service principal and managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/git/myGitCredentials`.
URI parameter: `workspaceId` (path, required, string uuid) — the workspace ID.
Response schema (200 OK, GitCredentialsConfigurationResponse — one of AutomaticGitCredentialsResponse, ConfiguredConnectionGitCredentialsResponse, or NoneGitCredentialsResponse): `source` — the Git credentials source, one of `Automatic`, `ConfiguredConnection`, or `None`; `ConfiguredConnectionGitCredentialsResponse` additionally carries `connectionId` (string uuid), the object ID of the connection.
Sample response when automatic: a JSON object holding only the always-present string `source`, set to `Automatic`, with no `connectionId`.
Sample response when configured by connection: a JSON object with `source` set to `ConfiguredConnection` and the uuid string `connectionId`, which the contract requires on that branch.
Sample response when not configured: a JSON object holding only `source`, set to `None`, with no `connectionId`.
Responses: 200 OK — GitCredentialsConfigurationResponse. 429 Too Many Requests — the service rate limit was exceeded, with a `Retry-After` header. Other status codes — common error codes UnknownError, InsufficientPrivileges (the caller does not have sufficient workspace permissions), and WorkspaceNotConnectedToGit (workspace is not connected to git).
