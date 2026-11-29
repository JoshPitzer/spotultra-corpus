---
plane: Fabric
spotultra_id: "801"
operation_id: Git_UpdateConnectionSettings
capability: deployment-lifecycle/git-connection/update-connection-settings
method: PATCH
path: /v1/workspaces/{workspaceId}/git/connectionSettings
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 801 — Git_UpdateConnectionSettings

## Operation

PATCH `/v1/workspaces/{workspaceId}/git/connectionSettings` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Changes the Git connection settings of a workspace connected to Git; currently this sets which workspace roles besides admin may change the connected Git branch.

## What it returns or changes

Sends a partial update: only properties in the body change and omitted ones stay as they were. The body's optional `additionalRolesAuthorizedToChangeBranch` takes `None` (only admins can change the branch) or `MemberAndContributor` (members and contributors can too). The 200 response returns the resulting `GitConnectionSettings` with the same member.

## Who can call it and at what scope

Scoped to the one workspace in the path. The caller must have the *admin* role for the workspace. Delegated scope: Workspace.ReadWrite.All. Supported identities: user, service principal and managed identity.

## Limitations

This API is part of a Preview release, provided for evaluation and development purposes only; it may change based on feedback and is not recommended for production use. The workspace must be connected to Git (`WorkspaceNotConnectedToGit` otherwise), and a caller who is not a workspace admin gets `InsufficientPrivileges`. Throttling: the Unified Quota for Platform APIs allows 500 calls per minute, and this API has its own limit of 50 calls per minute; a 429 response carries a `Retry-After` header.
