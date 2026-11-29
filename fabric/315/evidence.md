---
plane: Fabric
spotultra_id: "315"
operation_id: Git_UpdateMyGitCredentials
capability: deployment-lifecycle/git-credentials/update
method: PATCH
path: /v1/workspaces/{workspaceId}/git/myGitCredentials
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 315 — Git_UpdateMyGitCredentials

## Spec source

`tools/sources/authoring/deployment-lifecycle/actions/git-credentials.json` — the operation located by `"x-spotultra-spotultra-id": "315"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/deployment-lifecycle/actions/git-credentials.json` (spec record)

Permissions: the caller must have a contributor or higher workspace role. For configured connection Git credentials, the caller must have permission for the connection. (`paths["/v1/workspaces/{workspaceId}/git/myGitCredentials"]["patch"].description`)
Required Delegated Scopes: Workspace.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/git/myGitCredentials"]["patch"].description`)
Limitations: when using Automatic credentials source, this API is blocked for GitHub provider and for Service Principal. (`paths["/v1/workspaces/{workspaceId}/git/myGitCredentials"]["patch"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/git/update-my-git-credentials

Updates the user's Git credentials configuration details. Each user in the workspace has their own configured Git credentials. The Get My Git Credentials API can be used to get the current configuration. To get the connection ID, see Automate Git integration.
Microsoft Entra supported identities: User — Yes. Service principal and managed identities — supported only when source is ConfiguredConnection or None.
Interface: `PATCH https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/git/myGitCredentials`.
URI parameter: `workspaceId` (path, required, string uuid) — the workspace ID.
Request body (one of UpdateGitCredentialsToAutomaticRequest, UpdateGitCredentialsToConfiguredConnectionRequest, or UpdateGitCredentialsToNoneRequest): `source` (required, string: `Automatic`, `ConfiguredConnection`, or `None`) — the Git credentials source; `connectionId` (required when source is `ConfiguredConnection`, string uuid) — the object ID of the connection.
Sample requests: one per `source` value — the `Automatic` and `None` bodies send only the required string `source`, while the `ConfiguredConnection` body also sends the uuid string `connectionId`, which the contract requires on that branch.
Response schema (200 OK, GitCredentialsConfigurationResponse — one of AutomaticGitCredentialsResponse, ConfiguredConnectionGitCredentialsResponse, or NoneGitCredentialsResponse): the updated `source`, plus `connectionId` when configured by connection.
Responses: 200 OK — GitCredentialsConfigurationResponse. 429 Too Many Requests — the service rate limit was exceeded, with a `Retry-After` header. Other status codes — common error codes UnknownError, InsufficientPrivileges (caller has insufficient workspace permissions), WorkspaceNotConnectedToGit (workspace is not connected to git), ConnectionNotFound (the specified connection was not found), ConnectionMismatch (the connection does not match the Git provider details), and PrincipalTypeNotSupported (caller identity type is not supported).

## Upstream change

The spec copy was brought to `platform/swagger.json` paths["/workspaces/{workspaceId}/git/myGitCredentials"].patch in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `body.members[+connectionId]`
- `body.discriminators`
