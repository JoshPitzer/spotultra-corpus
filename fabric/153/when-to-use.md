---
plane: Fabric
spotultra_id: "153"
operation_id: Workspaces_AssignToCapacity
capability: workspaces-folders/capacity-assignment/assign
method: POST
path: /v1/workspaces/{workspaceId}/assignToCapacity
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 153 — Workspaces_AssignToCapacity

## Use this when

- A specific, named workspace needs to be moved onto a Fabric, Fabric trial, or Power BI Premium capacity so its items get that capacity's compute resources.
- A workspace containing non-Power BI Fabric items (like Lakehouses, Data Pipelines, or Notebooks) needs a capacity that actually supports those item types.
- A workspace currently running on shared or trial resources needs to be placed on dedicated capacity to meet performance or governance requirements.
- An administrator is provisioning a new workspace for a team and wants to put it on the team's assigned capacity by workspace ID.
- A capacity Admin is consolidating several workspaces onto one capacity, one workspace at a time, by ID.
- A workspace is being moved from one capacity to another and the new assignment needs to be requested explicitly for that workspace.
