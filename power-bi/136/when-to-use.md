---
plane: PowerBI
spotultra_id: "136"
operation_id: Groups_UpdateGroup
capability: workspaces-folders/workspaces/update
method: PATCH
path: /v1.0/myorg/groups/{groupId}
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 136 — Groups_UpdateGroup

## Use this when

- You want to rename a Power BI workspace to something clearer or more accurate.
- You need to fix a workspace name that no longer matches the team or project it belongs to.
- Your workspace runs on Premium capacity and you want to switch its default dataset storage format between small and large.
- You're standardizing workspace names across an organization and need to bring one workspace's name in line with the new convention.
- You're managing a workspace through a service principal and need to update its name programmatically.
- You want to rename a workspace and, if it's on Premium capacity, adjust its default dataset storage format in the same request.
