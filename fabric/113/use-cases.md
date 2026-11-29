---
plane: Fabric
spotultra_id: "113"
operation_id: Workspaces_GetWorkspace
capability: workspaces-folders/workspaces/get
method: GET
path: /v1/workspaces/{workspaceId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 113 — Workspaces_GetWorkspace

## 1. Confirming a workspace's capacity assignment

An engineer has just moved a workspace to a new capacity and wants to confirm the move actually landed before running downstream jobs against it. Looking up the workspace by its ID shows the current `capacityId` and whether `capacityAssignmentProgress` reads Completed, Failed, or still InProgress, so the engineer knows when it is safe to proceed.

## 2. Getting OneLake endpoints for a specific workspace

A data engineer building a pipeline needs the exact OneLake blob and DFS endpoints for one workspace so their tooling can read and write files there. Fetching the workspace by ID returns those endpoints directly, including the workspace-specific ones over private links if that setting is requested.

## 3. Verifying a workspace's identity before granting access

An administrator setting up automation that needs to authenticate as a workspace's own identity first needs to know whether that workspace has a dedicated application ID and service principal ID. Retrieving the workspace by its ID surfaces the `workspaceIdentity` values needed to complete the setup.
