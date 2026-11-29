---
plane: PowerBI
spotultra_id: "246"
operation_id: Groups_UpdateGroupUser
capability: user-access/workspace-users/update
method: PUT
path: /v1.0/myorg/groups/{groupId}/users
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 246 — Groups_UpdateGroupUser

## 1. Promoting a Contributor to Admin

A workspace owner wants to hand day-to-day management of a workspace to a trusted teammate who is currently only a Contributor. Updating their access right to Admin gives them full administrative control without removing and re-adding them.

## 2. Reducing a departing employee's access

Someone is leaving the team but will remain on a project for a short transition period, so a workspace admin wants to reduce their access from Member down to Viewer rather than removing them outright. Updating their access right accomplishes that in place.

## 3. Adjusting a service principal's role in an integration

An application's integration with a workspace has changed so that its service principal now only needs read access instead of the write access it was originally granted. Updating the service principal's access right to Viewer scopes it down to match its new role.
