---
plane: Fabric
spotultra_id: "311"
operation_id: Git_GetConnection
capability: deployment-lifecycle/git-connection/get-connection
method: GET
path: /v1/workspaces/{workspaceId}/git/connection
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 311 — Git_GetConnection

## 1. Confirming a workspace's Git setup before making changes

Before running a sync operation, an administrator wants to confirm which repository, branch, and directory a workspace is currently connected to. Getting the connection details shows the provider details and current state without risking any changes.

## 2. Auditing which workspaces are under source control

A governance team wants to know which workspaces in the tenant are connected to Git and which are not. Getting each workspace's connection details reveals its gitConnectionState — NotConnected, Connected, or ConnectedAndInitialized.

## 3. Checking the last sync time after an automated pipeline run

After an automated deployment pipeline runs, an engineer wants to confirm the workspace actually synced with the expected commit. Getting the connection details returns the head commit SHA and lastSyncTime to verify against the expected commit.
