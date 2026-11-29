---
plane: Fabric
spotultra_id: "636"
operation_id: Workspaces_UnassignFromDomain
capability: workspaces-folders/domain-assignment/unassign
method: POST
path: /v1/workspaces/{workspaceId}/unassignFromDomain
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 636 — Workspaces_UnassignFromDomain

## Use this when

- A workspace should no longer belong to any domain, and its current domain assignment needs to be cleared.
- A workspace is being pulled out of a domain's governance and grouping structure ahead of a reorganization, before it is optionally placed into a different domain later.
- A workspace was assigned to the wrong domain and the fix is to remove that assignment entirely, leaving it domain-less until a new assignment is made.
- A workspace is being retired from domain-scoped policies, reporting, or capacity groupings and needs to be detached from the domain that currently governs it.
- An administrator or workspace admin is cleaning up domain memberships and needs to release a specific workspace from its domain.
