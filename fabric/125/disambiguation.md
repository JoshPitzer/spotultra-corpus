---
plane: Fabric
spotultra_id: "125"
operation_id: PoolManagement_Get_Airflow_Pool_Template_(beta)
capability: apache-airflow-job/pool-templates/get
method: GET
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/poolTemplates/{poolTemplateId}?beta=true
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 125 — PoolManagement_Get_Airflow_Pool_Template_(beta)

## Commonly confused with

### Fabric 124 — PoolManagement_Delete_Airflow_Pool_Template_(beta)

Reading a pool template's settings is a separate operation from removing it: this operation retrieves a single pool template's details by ID without changing anything, while the sibling deletes it.

Choose Fabric 124 when: the goal is to permanently remove one pool template.
Choose this operation when: the goal is to view the settings of one specific pool template.

### Fabric 126 — PoolManagement_List_Airflow_Pool_Templates_(beta)

Fetching one pool template's details differs from seeing the full set: this operation returns one pool template by its known ID, while the sibling returns every pool template configured in the workspace.

Choose Fabric 126 when: the exact pool template ID isn't already known, or the goal is to see all pool templates in the workspace.
Choose this operation when: the pool template's ID is already known and only that one template's details are needed.

### Fabric 127 — PoolManagement_Create_Airflow_Pool_Template_(beta)

Reading an existing pool template is not the same as making a new one: this operation only returns an existing pool template's details, while the sibling adds a brand-new pool template to the workspace.

Choose Fabric 127 when: the goal is to add a new pool template with its own compute settings.
Choose this operation when: the goal is only to view the settings of a pool template that already exists.
