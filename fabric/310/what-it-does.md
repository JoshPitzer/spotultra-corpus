---
plane: Fabric
spotultra_id: "310"
operation_id: Git_Connect
capability: deployment-lifecycle/git-connection/connect
method: POST
path: /v1/workspaces/{workspaceId}/git/connect
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 310 — Git_Connect

## Operation

POST `/v1/workspaces/{workspaceId}/git/connect` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation connects a Fabric workspace to a Git repository and branch, recording which repository, branch, and directory the workspace should be linked to going forward. It establishes the link only — it does not sync any content between the workspace and the connected branch. Completing the sync requires calling Initialize Connection afterward, followed by either Commit To Git (to push workspace content to the branch) or Update From Git (to pull branch content into the workspace).

The caller specifies the Git provider details — either an Azure DevOps organization, project, repository, branch, and directory, or a GitHub owner, repository, branch, and directory (optionally with a GitHub Enterprise custom domain) — and optionally the Git credentials to use for authenticating to the provider. For GitHub, credentials must be a configured connection; for Azure DevOps, the credentials default to automatic if not specified.

## What it returns or changes

This is a write operation: it changes the workspace's Git connection state from not-connected to connected, recording the git provider details and, for user-specific authentication, the caller's Git credentials source. A successful call returns a 200 OK with no response body. It does not, by itself, move any content — no items are created, updated, or deleted in the workspace or the repository as a result of this call alone.

Notable request fields: `gitProviderDetails.gitProviderType` selects Azure DevOps or GitHub; `myGitCredentials.source` selects ConfiguredConnection (using a connection object) or Automatic (using default credentials, blocked for GitHub and Service Principal callers).

## Who can call it and at what scope

The effect is scoped to the single workspace identified by `workspaceId` — it does not affect any other workspace. The caller must have an admin role for that workspace, and if a configured connection is used for Git credentials, permission on that connection as well. The required delegated scope is Workspace.ReadWrite.All. User identities are always supported; service principal and managed identities are supported only when the Git credentials source is ConfiguredConnection.

## Limitations

When using the Automatic credentials source, this API is blocked for the GitHub provider and for Service Principal callers. Calling it on a workspace already connected to Git returns a WorkspaceAlreadyConnectedToGit error. A workspace with no capacity assigned returns a WorkspaceHasNoCapacityAssigned error.
