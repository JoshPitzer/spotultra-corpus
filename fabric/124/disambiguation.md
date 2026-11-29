---
plane: Fabric
spotultra_id: "124"
operation_id: PoolManagement_Delete_Airflow_Pool_Template_(beta)
capability: apache-airflow-job/pool-templates/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/poolTemplates/{poolTemplateId}?beta=true
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 124 — PoolManagement_Delete_Airflow_Pool_Template_(beta)

## Commonly confused with

### Fabric 125 — PoolManagement_Get_Airflow_Pool_Template_(beta)

Reading a pool template's settings is a separate operation from removing it: this operation deletes by ID, while the sibling retrieves a single pool template's details by ID without changing anything.

Choose Fabric 125 when: the goal is to view the settings of one specific pool template.
Choose this operation when: the goal is to permanently remove one pool template.

### Fabric 126 — PoolManagement_List_Airflow_Pool_Templates_(beta)

Enumerating pool templates is a read across the workspace, not an action on one: this operation deletes a single named pool template, while the sibling returns the full set of pool templates in a workspace without deleting anything.

Choose Fabric 126 when: the goal is to see which pool templates exist in a workspace.
Choose this operation when: the specific pool template to remove is already known by its ID.

### Fabric 127 — PoolManagement_Create_Airflow_Pool_Template_(beta)

Creating a pool template is the opposite of removing one: this operation deletes an existing pool template, while the sibling adds a brand-new pool template to the workspace.

Choose Fabric 127 when: the goal is to add a new pool template with its own compute settings.
Choose this operation when: the goal is to remove an existing pool template entirely.
