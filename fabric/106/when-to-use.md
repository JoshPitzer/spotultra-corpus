---
plane: Fabric
spotultra_id: "106"
operation_id: Workspaces_ListWorkspaces
capability: workspaces-folders/workspaces/list
method: GET
path: /v1/workspaces
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 106 — Workspaces_ListWorkspaces

## Use this when

- You want to see every Fabric workspace you personally have access to, including your own "My workspace."
- You need to find the id of a workspace you belong to before you can act on it, and you don't already know that id.
- You want to filter down to just the workspaces where you hold a particular role, such as Admin or Member.
- You want to page through your full set of accessible workspaces because there are more than fit in a single response.
- You need each workspace's private-link-capable, workspace-specific endpoint URL so you can call that workspace's APIs directly.
- You want to see which capacity or domain each of your workspaces is assigned to, or what tags have been applied to them.
- You're building a picker or dropdown that lets a signed-in user choose from the Fabric workspaces they can open.
