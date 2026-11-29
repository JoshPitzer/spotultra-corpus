---
plane: Fabric
spotultra_id: "25"
operation_id: Connections_UpdateConnectionRoleAssignment
capability: user-access/connection-role-assignments/update
method: PATCH
path: /v1/connections/{connectionId}/roleAssignments/{connectionRoleAssignmentId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 25 — Connections_UpdateConnectionRoleAssignment

## 1. Promoting a trusted user to resharing rights

A connection owner decides a long-time collaborator should be able to share the connection with new teammates directly, instead of routing every new request through the owner. Updating that person's existing assignment from User to UserWithReshare grants the additional capability without disturbing anything else about their access.

## 2. Handing off ownership before going on leave

A connection owner going on extended leave wants a deputy to take over full responsibility for the connection while they're away. Updating the deputy's existing assignment to Owner transfers full control immediately.

## 3. Scaling back over-broad access

An access review finds that a service principal was mistakenly given Owner rights on a connection when it only needs to use it. Updating that assignment down to User tightens access to what's actually required, without removing the service principal's access altogether.
