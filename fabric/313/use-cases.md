---
plane: Fabric
spotultra_id: "313"
operation_id: Git_InitializeConnection
capability: deployment-lifecycle/git-connection/initialize-connection
method: POST
path: /v1/workspaces/{workspaceId}/git/initializeConnection
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 313 — Git_InitializeConnection

## 1. Completing setup right after connecting a workspace

A workspace was just connected to a repository and branch, and the team needs to know what to do next to finish the Git integration setup. Initializing the connection returns the required action — updating from Git or committing to Git — that tells them which sync call to make.

## 2. Reconciling a workspace that already has content

A workspace already contains Fabric items and is being connected to a branch that also has content. Initializing the connection with an explicit strategy — preferring the remote branch or the existing workspace content — determines how the two sides are reconciled.

## 3. Tracking a long-running initialization to completion

A large workspace's Git initialization does not complete immediately. Initializing the connection returns a 202 Accepted with an operation id, which the caller polls until the initialization finishes and the required follow-up action is known.
