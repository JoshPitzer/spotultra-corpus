---
plane: Fabric
spotultra_id: "312"
operation_id: Git_Disconnect
capability: deployment-lifecycle/git-connection/disconnect
method: POST
path: /v1/workspaces/{workspaceId}/git/disconnect
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 312 — Git_Disconnect

## 1. Retiring a workspace's source control link

A workspace is being decommissioned and an administrator wants to remove its Git connection before archiving it. Disconnecting the workspace severs the link to the repository and branch cleanly.

## 2. Correcting a misconfigured connection

A workspace was accidentally connected to the wrong repository or branch. Disconnecting it removes the incorrect link so the workspace can be reconnected to the correct repository.

## 3. Pausing Git integration during a reorganization

During a restructuring of Fabric workspaces, a platform team wants to temporarily stop a workspace from syncing with its branch while they plan a new repository layout. Disconnecting the workspace halts the Git link without touching the workspace's existing content.
