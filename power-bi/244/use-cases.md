---
plane: PowerBI
spotultra_id: "244"
operation_id: Groups_GetGroupUsers
capability: user-access/workspace-users/list
method: GET
path: /v1.0/myorg/groups/{groupId}/users
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 244 — Groups_GetGroupUsers

## 1. Auditing who has access to a workspace

Someone responsible for a Power BI workspace wants to confirm exactly who can currently see or edit its content, and at what level, before a compliance review. Listing the workspace's users returns every principal with access and their access right in one call.

## 2. Verifying a recent access change took effect

After adding or promoting a colleague on a workspace, a person wants to double check that the access right actually shows up as expected. Reading the current user list confirms the change without guessing.

## 3. Deciding who to remove before a workspace handover

Before handing a workspace over to a new team, an owner needs the full current membership list so they can decide who should be removed and who should stay. This operation provides that list of users and their access rights as the starting point for the cleanup.
