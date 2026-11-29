---
plane: Fabric
spotultra_id: "636"
operation_id: Workspaces_UnassignFromDomain
capability: workspaces-folders/domain-assignment/unassign
method: POST
path: /v1/workspaces/{workspaceId}/unassignFromDomain
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 636 — Workspaces_UnassignFromDomain

## 1. Detaching a workspace ahead of a domain move

A workspace admin plans to move a workspace to a new domain during a reorganization but wants the removal handled as a separate, explicit step first. This operation clears the workspace's current domain assignment, leaving it domain-less until the new assignment is made.

## 2. Correcting a workspace assigned to the wrong domain

A workspace was mistakenly placed under a domain that doesn't match its actual business unit. The workspace admin calls this operation with the workspace's ID to clear the incorrect assignment before deciding on the correct domain.

## 3. Releasing a workspace from domain governance

A workspace no longer needs to be subject to a domain's grouping and governance policies — for example, it is being repurposed outside the domain structure. This operation removes its domain assignment entirely, without requiring any domain ID to be supplied.
