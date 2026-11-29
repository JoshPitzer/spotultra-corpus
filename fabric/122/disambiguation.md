---
plane: Fabric
spotultra_id: "122"
operation_id: Items_ListApacheAirflowJobs
capability: apache-airflow-job/apache-airflow-job/list
method: GET
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 122 — Items_ListApacheAirflowJobs

## Commonly confused with

### Fabric 123 — Items_CreateApacheAirflowJob

Sibling 123 makes a new Apache Airflow job (a POST that changes tenant state); this operation only reads and returns the jobs that already exist.

Choose Fabric 123 when: a new Apache Airflow job needs to be created in the workspace.
Choose this operation when: the existing Apache Airflow jobs in a workspace need to be seen or enumerated.

### Fabric 130 — Items_DeleteApacheAirflowJob

Sibling 130 removes one named Apache Airflow job by its ID (a DELETE that changes tenant state); this operation only reads and lists every job in the workspace.

Choose Fabric 130 when: a specific, already-identified Apache Airflow job needs to be removed.
Choose this operation when: the goal is to see which Apache Airflow jobs exist, not to remove any of them.

### Fabric 131 — Items_GetApacheAirflowJob

Sibling 131 retrieves the properties of one single Apache Airflow job identified by its ID; this operation retrieves every job in the workspace at once, without needing any individual job's ID.

Choose Fabric 131 when: the job's ID is already known and only that one job's details are needed.
Choose this operation when: the full set of Apache Airflow jobs in the workspace (or a folder) is needed, or the job's ID isn't known yet.

### Fabric 132 — Items_UpdateApacheAirflowJob

Sibling 132 changes the display name or description of one named Apache Airflow job (a PATCH that changes tenant state); this operation only reads and lists jobs, changing nothing.

Choose Fabric 132 when: an existing Apache Airflow job's display name or description needs to change.
Choose this operation when: the aim is only to see which Apache Airflow jobs exist, not to change any of them.

### Fabric 145 — Items_GetApacheAirflowJobDefinition

Sibling 145 fetches the full internal definition payload (the Airflow and compute configuration) of one specific Apache Airflow job; this operation returns only the summary properties of every job in the workspace, not any job's definition contents.

Choose Fabric 145 when: the detailed configuration payload of one already-identified Apache Airflow job is needed.
Choose this operation when: only the summary list of jobs (name, description, ID, and similar properties) across the workspace is needed.

### Fabric 146 — Items_UpdateApacheAirflowJobDefinition

Sibling 146 overwrites the full definition payload of one specific Apache Airflow job (a POST that changes tenant state); this operation only reads and lists jobs at the summary level, changing nothing.

Choose Fabric 146 when: an existing Apache Airflow job's underlying definition payload needs to be replaced.
Choose this operation when: the aim is only to see which Apache Airflow jobs exist in the workspace, not to change any job's definition.
