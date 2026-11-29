---
plane: PowerBI
spotultra_id: "247"
operation_id: Groups_DeleteUserInGroup
capability: user-access/workspace-users/remove
method: DELETE
path: /v1.0/myorg/groups/{groupId}/users/{user}
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 247 — Groups_DeleteUserInGroup

## 1. Offboarding a departing team member

A workspace owner learns that a team member has left the project and needs their access to the workspace revoked immediately. Deleting that user's permissions from the workspace removes their access in one call.

## 2. Retiring an integration's service principal

A service principal that was granted access to a workspace for an integration is being decommissioned, and its access should be cut off cleanly. Removing the service principal from the workspace ensures it can no longer read or modify its content.

## 3. Cleaning up over-broad workspace membership

While reviewing workspace membership, an owner finds a guest user who was accidentally given access and should never have had it. Deleting that user from the workspace removes the mistaken grant.
