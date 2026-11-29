---
plane: Fabric
spotultra_id: "779"
operation_id: Git_GetConnectionSettings
capability: deployment-lifecycle/git-connection/get-connection-settings
method: GET
path: /v1/workspaces/{workspaceId}/git/connectionSettings
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 779 — Git_GetConnectionSettings

## Operation

GET `/v1/workspaces/{workspaceId}/git/connectionSettings` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Reads the Git connection settings of a workspace that is connected to Git, which currently say which workspace roles besides admin may change the connected Git branch.

## What it returns or changes

A read with no side effects. The 200 response is a `GitConnectionSettings` object whose only member, `additionalRolesAuthorizedToChangeBranch`, is `None` (only admins can change the branch, the default) or `MemberAndContributor` (members and contributors can change it too). The spec notes that more values may be added over time.

## Who can call it and at what scope

Scoped to the one workspace in the path. The caller needs a *contributor* or higher workspace role. Delegated scopes: Workspace.Read.All or Workspace.ReadWrite.All. Supported identities: user, service principal and managed identity.

## Limitations

This API is part of a Preview release, provided for evaluation and development purposes only; it may change based on feedback and is not recommended for production use. The workspace must be connected to Git; otherwise the call fails with `WorkspaceNotConnectedToGit`. A caller without enough workspace permissions gets `InsufficientPrivileges`. Throttling: the Unified Quota for Platform APIs allows 500 calls per minute, and this API has its own limit of 50 calls per minute; a 429 response carries a `Retry-After` header.
