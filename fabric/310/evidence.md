---
plane: Fabric
spotultra_id: "310"
operation_id: Git_Connect
capability: deployment-lifecycle/git-connection/connect
method: POST
path: /v1/workspaces/{workspaceId}/git/connect
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 310 — Git_Connect

## Spec source

`tools/sources/authoring/deployment-lifecycle/actions/git-connection.json` — the operation located by `"x-spotultra-spotultra-id": "310"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/deployment-lifecycle/actions/git-connection.json` (spec record)

Permissions: the caller must have an admin role for the workspace. For configured connection Git credentials, the caller must have permission for the connection. (`paths["/v1/workspaces/{workspaceId}/git/connect"]["post"].description`)
Required Delegated Scopes: Workspace.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/git/connect"]["post"].description`)
Limitations: when using Automatic credentials source, this API is blocked for GitHub provider and for Service Principal. (`paths["/v1/workspaces/{workspaceId}/git/connect"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/git/connect

Connect a specific workspace to a git repository and branch. This operation does not sync between the workspace and the connected branch. To complete the sync, use the Initialize Connection operation and follow with either the Commit To Git or the Update From Git operation.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Supported only when myGitCredentials.source is ConfiguredConnection.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/git/connect`.
Request body: `gitProviderDetails` (required) — AzureDevOpsDetails or GitHubDetails, describing the repository, branch, and directory; `myGitCredentials` (optional) — ConfiguredConnectionGitCredentials or AutomaticGitCredentials; required for GitHub, optional (defaults to Automatic) for Azure DevOps.
Responses: 200 OK on success with no body. 429 Too Many Requests returns a `Retry-After` header. Other error codes include UnknownError, WorkspaceAlreadyConnectedToGit, WorkspaceHasNoCapacityAssigned, InsufficientPrivileges, and PrincipalTypeNotSupported.

## Upstream change

The spec copy was brought to `platform/swagger.json` paths["/workspaces/{workspaceId}/git/connect"].post in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `body.members[+connectionSettings.additionalRolesAuthorizedToChangeBranch]`
