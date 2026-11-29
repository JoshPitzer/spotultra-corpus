---
plane: Fabric
spotultra_id: "146"
operation_id: Items_UpdateApacheAirflowJobDefinition
capability: apache-airflow-job/apache-airflow-job/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 146 — Items_UpdateApacheAirflowJobDefinition

## Commonly confused with

### Fabric 122 — Items_ListApacheAirflowJobs

Sibling 122 only reads and lists every Apache Airflow job in the workspace at the summary level, changing nothing; this operation replaces the full definition payload of one specific job.

Choose Fabric 122 when: the aim is only to see which Apache Airflow jobs exist in the workspace, not to change any job's definition.
Choose this operation when: an existing Apache Airflow job's underlying definition payload needs to be replaced.

### Fabric 123 — Items_CreateApacheAirflowJob

Sibling 123 creates the Apache Airflow job itself, with its definition supplied only at creation time if desired; this operation replaces the definition of a job that already exists.

Choose Fabric 123 when: the Apache Airflow job doesn't exist yet and needs to be created.
Choose this operation when: the definition of an already-existing Apache Airflow job needs to be replaced.

### Fabric 130 — Items_DeleteApacheAirflowJob

Sibling 130 removes the job entirely; this operation replaces the job's definition but keeps the job itself in place.

Choose Fabric 130 when: the Apache Airflow job needs to be removed rather than reconfigured.
Choose this operation when: the definition of an existing Apache Airflow job needs to be replaced, while the job stays in place.

### Fabric 131 — Items_GetApacheAirflowJob

Sibling 131 only reads the job's item-level summary properties, changing nothing; this operation replaces the job's underlying definition.

Choose Fabric 131 when: only the job's current summary properties need to be seen, not its definition changed.
Choose this operation when: the Apache Airflow job's underlying definition payload needs to be replaced.

### Fabric 132 — Items_UpdateApacheAirflowJob

Sibling 132 changes only the job's item-level display name or description; this operation replaces the job's full internal definition payload (its Airflow and compute configuration).

Choose Fabric 132 when: only the job's display name or description needs to change, not its underlying definition.
Choose this operation when: the Apache Airflow job's underlying definition payload needs to be replaced.

### Fabric 145 — Items_GetApacheAirflowJobDefinition

Sibling 145 only retrieves the job's current definition, changing nothing; this operation replaces the job's definition with a new one supplied by the caller.

Choose Fabric 145 when: the current definition payload of an Apache Airflow job needs to be retrieved, not replaced.
Choose this operation when: the Apache Airflow job's underlying definition payload needs to be replaced.
