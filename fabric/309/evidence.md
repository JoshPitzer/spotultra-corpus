---
plane: Fabric
spotultra_id: "309"
operation_id: Git_CommitToGit
capability: deployment-lifecycle/git-sync/commit
method: POST
path: /v1/workspaces/{workspaceId}/git/commitToGit
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 309 — Git_CommitToGit

## Spec source

`tools/sources/authoring/deployment-lifecycle/actions/git-sync.json` — the operation located by `"x-spotultra-spotultra-id": "309"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/deployment-lifecycle/actions/git-sync.json` (spec record)

Permissions: the caller must have a contributor or higher workspace role. (`paths["/v1/workspaces/{workspaceId}/git/commitToGit"]["post"].description`)
Required Delegated Scopes: Workspace.GitCommit.All. (`paths["/v1/workspaces/{workspaceId}/git/commitToGit"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/git/commit-to-git

Commits the changes made in the workspace to the connected remote branch. This API supports long running operations (LRO).
To use this API, the caller's Git credentials must be configured using the Update My Git Credentials API. The Get My Git Credentials API can be used to check the Git credentials configuration.
Callers can choose to commit all changes or only specific changed items. To sync the workspace for the first time, this API is used after the Connect and Initialize Connection APIs.
Microsoft Entra supported identities: User — Yes. Service principal and Managed identities — only supported when all the items involved in the operation support service principals.
Request body: mode (required — CommitMode of either "All", which commits all uncommitted changes without requiring an item list, or "Selective", which commits only the specified items), comment (optional, max length 300 — if omitted, the default Git provider comment is used), items (specific items to commit, relevant only for Selective mode, retrievable from the Get Status API), workspaceHead (the full SHA hash the workspace is synced to, retrievable from the Get Status API).
Responses: 200 OK on synchronous completion. 202 Accepted with Location, x-ms-operation-id, and Retry-After headers while the commit is in progress. Error codes include WorkspaceNotConnectedToGit, WorkspaceHasNoCapacityAssigned, WorkspaceHeadMismatch, WorkspacePreviousOperationInProgress, InsufficientPrivileges, and PrincipalTypeNotSupported.

## Upstream change

The spec copy was brought to `platform/swagger.json` paths["/workspaces/{workspaceId}/git/commitToGit"].post in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `body.members[+itemsWithFileSelection]`
