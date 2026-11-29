---
plane: Fabric
spotultra_id: "316"
operation_id: Git_GetStatus
capability: deployment-lifecycle/git-sync/get-status
method: GET
path: /v1/workspaces/{workspaceId}/git/status
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 316 — Git_GetStatus

## Spec source

`tools/sources/authoring/deployment-lifecycle/actions/git-sync.json` — the operation located by `"x-spotultra-spotultra-id": "316"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/deployment-lifecycle/actions/git-sync.json` (spec record)

Permissions: the caller must have a contributor or higher workspace role. (`paths["/v1/workspaces/{workspaceId}/git/status"]["get"].description`)
Required Delegated Scopes: Workspace.GitUpdate.All or Workspace.GitCommit.All. (`paths["/v1/workspaces/{workspaceId}/git/status"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/git/get-status

Returns the Git status of items in the workspace, that can be committed to Git. This API supports long running operations (LRO).
The status indicates changes to items since the last workspace and remote branch sync. If the remote and workspace items were both modified, the API flags a conflict. The API should not be called while an Update From Git operation is executing.
To use this API, the caller's Git credentials must be configured using the Update My Git Credentials API. The Get My Git Credentials API can be used to check the Git credentials configuration.
Microsoft Entra supported identities: User — Yes. Service principal and Managed identities — Yes.
Responses: 200 OK returns a GitStatusResponse — workspaceHead (the full SHA hash the workspace is synced to), remoteCommitHash (the remote's full SHA commit hash), and changes (a list of item changes, each carrying item metadata, the workspace-side change type, the remote-side change type, and a conflictType of None, Conflict, or SameChanges). 202 Accepted with Location, x-ms-operation-id, and Retry-After headers while status retrieval is in progress. Error codes include WorkspaceNotConnectedToGit, WorkspaceHasNoCapacityAssigned, InsufficientPrivileges, and PrincipalTypeNotSupported.

## Upstream change

The spec copy was brought to `platform/swagger.json` paths["/workspaces/{workspaceId}/git/status"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[changes].items.members[+fileChanges]`
- `query_parameters`
