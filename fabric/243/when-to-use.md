---
plane: Fabric
spotultra_id: "243"
operation_id: Items_ListEnvironments
capability: spark/environment/list
method: GET
path: /v1/workspaces/{workspaceId}/environments
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 243 — Items_ListEnvironments

## Use this when

- You need to see every Spark environment that exists in a specific workspace.
- You want to check the current publish state (running, succeeded, failed, and so on) of all environments in a workspace at once.
- You're building a picker or dropdown that needs to show a user the environments available in their workspace.
- You want to list only the environments directly in a workspace, without descending into nested folders.
- You need to list the environments under one particular folder in a workspace.
- You're paging through a workspace with a large number of environments and need to retrieve them a batch at a time.
- You want a quick inventory of environment display names, descriptions, and sensitivity labels within a workspace, without inspecting each one individually.
