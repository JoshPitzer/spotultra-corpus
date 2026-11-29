---
plane: Fabric
spotultra_id: "309"
operation_id: Git_CommitToGit
capability: deployment-lifecycle/git-sync/commit
method: POST
path: /v1/workspaces/{workspaceId}/git/commitToGit
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 309 — Git_CommitToGit

## Operation

POST `/v1/workspaces/{workspaceId}/git/commitToGit` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation commits the uncommitted changes in a Fabric workspace to the connected remote Git branch. The caller chooses a commit mode: "All" commits every uncommitted change in the workspace without needing to list them, while "Selective" commits only the specific items the caller names. Before this operation can be used, the caller's Git credentials must already be configured, and the workspace must already be connected to a Git repository — this is typically the API used to perform the very first sync after connecting and initializing that connection, as well as for every subsequent commit afterward. The operation runs as a long-running operation, so Fabric may accept the request and process the commit asynchronously.

## What it returns or changes

On synchronous completion the response is 200 OK with no body. When accepted for asynchronous processing, the response is 202 with a Location header, an x-ms-operation-id, and a Retry-After value used to track the commit through completion. The effect on tenant state is that the workspace's changes are written into the connected remote Git repository as a new commit.

Notable optional parameters: `comment` (up to 300 characters) supplies a message for the commit — if omitted, the Git provider's default comment is used instead; `items` names the specific items to commit and only applies when `mode` is "Selective"; `workspaceHead` supplies the full SHA hash the workspace is currently synced to, which can be retrieved from the Git status operation and is used to detect whether the workspace state has moved since the caller last checked.

## Who can call it and at what scope

This operation is scoped to the calling workspace, not tenant-wide: its effect is committing that workspace's own changes to its own connected Git repository. The caller must hold a contributor role or higher on the workspace. The required delegated scope is Workspace.GitCommit.All.

Supported Microsoft Entra identities: a user identity is fully supported. A service principal or managed identity is supported only when every item involved in the operation supports service principals.

## Limitations

None stated.
