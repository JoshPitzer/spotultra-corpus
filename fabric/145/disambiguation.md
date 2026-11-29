---
plane: Fabric
spotultra_id: "145"
operation_id: Items_GetApacheAirflowJobDefinition
capability: apache-airflow-job/apache-airflow-job/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 145 — Items_GetApacheAirflowJobDefinition

## Commonly confused with

### Fabric 122 — Items_ListApacheAirflowJobs

Sibling 122 returns only the summary properties of every job in the workspace, not any job's definition contents; this operation returns the full definition payload of one specific job.

Choose Fabric 122 when: only the summary list of jobs (name, description, ID, and similar properties) across the workspace is needed.
Choose this operation when: the detailed configuration payload of one already-identified Apache Airflow job is needed.

### Fabric 123 — Items_CreateApacheAirflowJob

Sibling 123 creates the Apache Airflow job, optionally supplying its initial definition as part of that creation; this operation retrieves the definition of a job that already exists.

Choose Fabric 123 when: the Apache Airflow job doesn't exist yet and needs to be created, whether empty or with an initial definition.
Choose this operation when: the configuration payload of an already-existing Apache Airflow job needs to be retrieved.

### Fabric 130 — Items_DeleteApacheAirflowJob

Sibling 130 removes the job itself; this operation only reads the job's definition, changing nothing.

Choose Fabric 130 when: the Apache Airflow job needs to be removed.
Choose this operation when: the configuration payload of a specific Apache Airflow job needs to be retrieved without removing it.

### Fabric 131 — Items_GetApacheAirflowJob

Sibling 131 retrieves only the job's summary properties — id, display name, description, folder, tags, and similar — not its definition contents; this operation retrieves the job's full internal definition payload.

Choose Fabric 131 when: only the job's summary properties are needed, not its full definition.
Choose this operation when: the detailed configuration payload of the Apache Airflow job is needed.

### Fabric 132 — Items_UpdateApacheAirflowJob

Sibling 132 changes the job's item-level display name or description, not its definition; this operation only reads the job's definition, changing nothing.

Choose Fabric 132 when: the job's display name or description needs to change, not its underlying definition.
Choose this operation when: the detailed configuration payload of the Apache Airflow job needs to be retrieved.

### Fabric 146 — Items_UpdateApacheAirflowJobDefinition

Sibling 146 replaces the job's definition payload with a new one; this operation only retrieves the job's current definition, changing nothing.

Choose Fabric 146 when: the Apache Airflow job's underlying definition payload needs to be replaced.
Choose this operation when: the current definition payload of an Apache Airflow job needs to be retrieved, not replaced.
