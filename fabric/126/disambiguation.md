---
plane: Fabric
spotultra_id: "126"
operation_id: PoolManagement_List_Airflow_Pool_Templates_(beta)
capability: apache-airflow-job/pool-templates/list
method: GET
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/poolTemplates?beta=true
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 126 — PoolManagement_List_Airflow_Pool_Templates_(beta)

## Commonly confused with

### Fabric 124 — PoolManagement_Delete_Airflow_Pool_Template_(beta)

Seeing what pool templates exist is different from acting on one: this operation returns the full set of pool templates without changing anything, while the sibling deletes a single named pool template.

Choose Fabric 124 when: the specific pool template to remove is already known by its ID.
Choose this operation when: the goal is to see which pool templates exist in a workspace.

### Fabric 125 — PoolManagement_Get_Airflow_Pool_Template_(beta)

Listing the full set differs from fetching one entry: this operation returns every pool template in the workspace, while the sibling returns only the one pool template whose ID is already known.

Choose Fabric 125 when: the pool template's ID is already known and only that one template's details are needed.
Choose this operation when: the exact pool template ID isn't already known, or the goal is to see all pool templates in the workspace.

### Fabric 127 — PoolManagement_Create_Airflow_Pool_Template_(beta)

Enumerating pool templates is a read across the workspace, not a write: this operation only returns existing pool templates, while the sibling adds a brand-new pool template to the workspace.

Choose Fabric 127 when: the goal is to add a new pool template with its own compute settings.
Choose this operation when: the goal is to see which pool templates already exist in a workspace.
