---
plane: Fabric
spotultra_id: "132"
operation_id: Items_UpdateApacheAirflowJob
capability: apache-airflow-job/apache-airflow-job/update
method: PATCH
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 132 — Items_UpdateApacheAirflowJob

## Commonly confused with

### Fabric 122 — Items_ListApacheAirflowJobs

Sibling 122 only reads and lists every Apache Airflow job in the workspace, changing nothing; this operation changes the display name or description of one named job.

Choose Fabric 122 when: the aim is only to see which Apache Airflow jobs exist, not to change any of them.
Choose this operation when: an existing Apache Airflow job's display name or description needs to change.

### Fabric 123 — Items_CreateApacheAirflowJob

Sibling 123 creates the Apache Airflow job in the first place; this operation changes the display name or description of a job that already exists.

Choose Fabric 123 when: the Apache Airflow job does not exist yet and needs to be created.
Choose this operation when: the display name or description of an already-existing Apache Airflow job needs to change.

### Fabric 130 — Items_DeleteApacheAirflowJob

Sibling 130 removes the job entirely; this operation changes the job's display name or description but leaves the job itself in place.

Choose Fabric 130 when: the Apache Airflow job needs to be removed rather than changed.
Choose this operation when: an existing Apache Airflow job's display name or description needs to change, while the job itself stays.

### Fabric 131 — Items_GetApacheAirflowJob

Sibling 131 only reads the job's current properties, changing nothing; this operation changes the job's display name or description.

Choose Fabric 131 when: only the job's current properties need to be seen, not changed.
Choose this operation when: an existing Apache Airflow job's display name or description needs to change.

### Fabric 145 — Items_GetApacheAirflowJobDefinition

Sibling 145 only reads the job's full internal definition payload, changing nothing; this operation changes the job's display name or description, not its definition.

Choose Fabric 145 when: the detailed configuration payload of the Apache Airflow job needs to be retrieved.
Choose this operation when: the job's display name or description needs to change, not its underlying definition.

### Fabric 146 — Items_UpdateApacheAirflowJobDefinition

Sibling 146 replaces the job's full internal definition payload (its Airflow and compute configuration); this operation changes only the job's item-level display name or description.

Choose Fabric 146 when: the Apache Airflow job's underlying definition payload needs to be replaced.
Choose this operation when: only the job's display name or description needs to change, not its underlying definition.
