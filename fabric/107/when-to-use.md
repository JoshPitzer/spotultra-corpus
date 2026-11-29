---
plane: Fabric
spotultra_id: "107"
operation_id: Workspaces_CreateWorkspace
capability: workspaces-folders/workspaces/create
method: POST
path: /v1/workspaces
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 107 — Workspaces_CreateWorkspace

## Use this when

- You need a new, empty workspace to hold a set of Fabric items for a project or team.
- You're setting up a dedicated space for a new team's lakehouses, notebooks, and reports.
- You want the new workspace assigned to a specific capacity as soon as it's created.
- You want the new workspace placed into a particular domain right from the start.
- You're provisioning workspaces programmatically, for example as part of onboarding a new department.
- You need to give the workspace a description at the time it's created, alongside its name.
