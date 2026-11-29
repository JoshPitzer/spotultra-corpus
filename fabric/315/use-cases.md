---
plane: Fabric
spotultra_id: "315"
operation_id: Git_UpdateMyGitCredentials
capability: deployment-lifecycle/git-credentials/update
method: PATCH
path: /v1/workspaces/{workspaceId}/git/myGitCredentials
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 315 — Git_UpdateMyGitCredentials

## 1. Setting up Git credentials for the first time

A contributor joins a Git-connected workspace and finds their credentials source is not configured. They call this operation to set their source to a configured connection, supplying the connection ID, so their Git operations in the workspace can proceed.

## 2. Switching to a newly created connection

An organization replaces an old Git provider connection with a new one. A contributor whose credentials pointed at the old connection updates their configuration to reference the new connection's ID, keeping their Git access working under the new setup.

## 3. Clearing Git credentials before leaving a project

A contributor is rolling off a project and wants to remove their personal Git credentials configuration from the workspace rather than leave it configured. They call this operation with the source set to none, clearing their configuration.
