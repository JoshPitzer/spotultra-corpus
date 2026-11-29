---
plane: Fabric
spotultra_id: "228"
operation_id: Workspaces_DeprovisionIdentity
capability: workspaces-folders/workspace-identity/deprovision
method: POST
path: /v1/workspaces/{workspaceId}/deprovisionIdentity
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 228 — Workspaces_DeprovisionIdentity

## 1. Decommissioning a workspace's identity during cleanup

A workspace is being retired and an administrator wants to remove all of its standing credentials, including its managed identity, before the workspace itself is archived or deleted. This operation removes the workspace's application ID and service principal ID.

## 2. Removing an identity after switching authentication methods

Items in a workspace that previously authenticated using the workspace's identity have been reconfigured to use a different credential. The workspace admin calls this operation to remove the now-unused identity so it no longer exists as standing tenant state.

## 3. Responding to a security review finding

A security review flags a workspace identity that was provisioned but is not actually used by any item in the workspace, treating it as an unnecessary standing credential. The workspace admin removes it with this operation to reduce the tenant's identity footprint.
