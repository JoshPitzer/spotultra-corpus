---
plane: Fabric
spotultra_id: "317"
operation_id: Git_UpdateFromGit
capability: deployment-lifecycle/git-sync/update-from-git
method: POST
path: /v1/workspaces/{workspaceId}/git/updateFromGit
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 317 — Git_UpdateFromGit

## Spec source

`tools/sources/authoring/deployment-lifecycle/actions/git-sync.json` — the operation located by `"x-spotultra-spotultra-id": "317"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/deployment-lifecycle/actions/git-sync.json` (spec record)

Permissions: the caller must have a contributor or higher workspace role. (`paths["/v1/workspaces/{workspaceId}/git/updateFromGit"]["post"].description`)
Required Delegated Scopes: Workspace.GitUpdate.All. (`paths["/v1/workspaces/{workspaceId}/git/updateFromGit"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/git/update-from-git

Updates the workspace with commits pushed to the connected branch. This API supports long running operations (LRO).
To use this API, the caller's Git credentials must be configured using the Update My Git Credentials API. The Get My Git Credentials API can be used to check the Git credentials configuration.
The update only affects items in the workspace that were changed in those commits. If called after the Connect and Initialize Connection APIs, it performs a full update of the entire workspace.
Microsoft Entra supported identities: User — Yes. Service principal and Managed identities — only supported when all the items involved in the operation support service principals.
Request body: remoteCommitHash (required — the remote's full SHA commit hash to update to), workspaceHead (the full SHA hash the workspace is synced to; may be null only right after Initialize Connection, otherwise validated against the system's known head), conflictResolution (the resolution to apply when items are in conflict — if conflicts exist and no resolution is specified, the update does not start), options.allowOverrideItems (boolean, default false — consent to override incoming items during the update; if incoming items are present and this is not set to true, the update does not start).
Responses: 200 OK on synchronous completion. 202 Accepted with Location, x-ms-operation-id, and Retry-After headers while the update is in progress. Error codes include WorkspaceNotConnectedToGit, WorkspaceHasNoCapacityAssigned, WorkspaceHeadMismatch, WorkspacePreviousOperationInProgress, MissingDependency, PotentialDuplicateDisplayNameAndType, DependencyDeletionFailed, InsufficientPrivileges, and PrincipalTypeNotSupported.

## Upstream change

The spec copy was brought to `platform/swagger.json` paths["/workspaces/{workspaceId}/git/updateFromGit"].post in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `body.members[+options.itemOptionsByLogicalId]`
- `body.members[+options.deploymentPlan.referenceType]`
- `body.members[+options.deploymentPlan.itemId]`
- `body.members[+options.deploymentPlan.logicalId]`
- `body.discriminators`
- `query_parameters`
