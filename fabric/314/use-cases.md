---
plane: Fabric
spotultra_id: "314"
operation_id: Git_GetMyGitCredentials
capability: deployment-lifecycle/git-credentials/get
method: GET
path: /v1/workspaces/{workspaceId}/git/myGitCredentials
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 314 — Git_GetMyGitCredentials

## 1. Checking why a Git sync is failing

A contributor's changes aren't syncing to the connected Git repository as expected. Before changing anything, they call this operation to see whether their credentials source is set to Automatic, a configured connection, or not configured at all, to understand what's actually in effect.

## 2. Confirming Git credentials before onboarding to a workspace

A new team member has just been given contributor access to a Git-connected workspace. They check this operation first to see whether their Git credentials are already configured automatically or whether they'll need to set up a connection.

## 3. Locating the connection backing a user's Git access

An administrator helping a user troubleshoot Git access wants to know which connection ID is currently used for that user's credentials. They call this operation to retrieve the current configuration, including the connection ID if one is configured.
