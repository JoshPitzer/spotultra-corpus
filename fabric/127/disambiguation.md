---
plane: Fabric
spotultra_id: "127"
operation_id: PoolManagement_Create_Airflow_Pool_Template_(beta)
capability: apache-airflow-job/pool-templates/create
method: POST
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/poolTemplates?beta=true
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 127 — PoolManagement_Create_Airflow_Pool_Template_(beta)

## Commonly confused with

### Fabric 124 — PoolManagement_Delete_Airflow_Pool_Template_(beta)

Creating a pool template is the opposite of removing one: this operation adds a brand-new pool template to the workspace, while the sibling deletes an existing pool template by ID.

Choose Fabric 124 when: the goal is to remove an existing pool template entirely.
Choose this operation when: the goal is to add a new pool template with its own compute settings.

### Fabric 125 — PoolManagement_Get_Airflow_Pool_Template_(beta)

Making a new pool template is not the same as reading an existing one: this operation adds a new pool template to the workspace, while the sibling only returns the details of a pool template that already exists.

Choose Fabric 125 when: the goal is only to view the settings of a pool template that already exists.
Choose this operation when: the goal is to add a new pool template with its own compute settings.

### Fabric 126 — PoolManagement_List_Airflow_Pool_Templates_(beta)

Adding a pool template is a write, not a read across the workspace: this operation creates one new pool template, while the sibling only returns the existing pool templates without creating anything.

Choose Fabric 126 when: the goal is to see which pool templates already exist in a workspace.
Choose this operation when: the goal is to add a new pool template with its own compute settings.
