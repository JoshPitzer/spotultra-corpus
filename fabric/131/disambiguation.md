---
plane: Fabric
spotultra_id: "131"
operation_id: Items_GetApacheAirflowJob
capability: apache-airflow-job/apache-airflow-job/get
method: GET
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 131 — Items_GetApacheAirflowJob

## Commonly confused with

### Fabric 122 — Items_ListApacheAirflowJobs

Sibling 122 returns every Apache Airflow job in the workspace at once, without needing any individual job's ID; this operation returns only the one job whose ID is supplied.

Choose Fabric 122 when: the full set of Apache Airflow jobs in the workspace (or a folder) is needed, or the job's ID isn't known yet.
Choose this operation when: the job's ID is already known and only that one job's details are needed.

### Fabric 123 — Items_CreateApacheAirflowJob

Sibling 123 brings a new Apache Airflow job into existence; this operation only reads the properties of a job that already exists.

Choose Fabric 123 when: an Apache Airflow job that doesn't exist yet needs to be created.
Choose this operation when: details about an already-existing Apache Airflow job are needed.

### Fabric 130 — Items_DeleteApacheAirflowJob

Sibling 130 removes the specific Apache Airflow job; this operation only reads its properties, changing nothing.

Choose Fabric 130 when: the specific Apache Airflow job itself needs to be removed.
Choose this operation when: details about a specific Apache Airflow job are needed without removing it.

### Fabric 132 — Items_UpdateApacheAirflowJob

Sibling 132 changes the display name or description of the Apache Airflow job; this operation only reads its current properties, changing nothing.

Choose Fabric 132 when: an existing Apache Airflow job's display name or description needs to change.
Choose this operation when: only the job's current properties need to be seen, not changed.

### Fabric 145 — Items_GetApacheAirflowJobDefinition

Sibling 145 retrieves the job's full internal definition payload (its Airflow and compute configuration); this operation retrieves only the job's summary properties — id, display name, description, folder, tags, and similar — not its definition contents.

Choose Fabric 145 when: the detailed configuration payload of the Apache Airflow job is needed.
Choose this operation when: only the job's summary properties are needed, not its full definition.

### Fabric 146 — Items_UpdateApacheAirflowJobDefinition

Sibling 146 replaces the job's full definition payload; this operation only reads the job's summary properties, changing nothing.

Choose Fabric 146 when: the Apache Airflow job's underlying definition payload needs to be replaced.
Choose this operation when: only the job's current summary properties need to be seen, not its definition changed.
