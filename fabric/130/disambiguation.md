---
plane: Fabric
spotultra_id: "130"
operation_id: Items_DeleteApacheAirflowJob
capability: apache-airflow-job/apache-airflow-job/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 130 — Items_DeleteApacheAirflowJob

## Commonly confused with

### Fabric 122 — Items_ListApacheAirflowJobs

Sibling 122 only reads and lists every Apache Airflow job in the workspace, changing nothing; this operation removes one named job.

Choose Fabric 122 when: the goal is to see which Apache Airflow jobs exist, not to remove any of them.
Choose this operation when: a specific, already-identified Apache Airflow job needs to be removed.

### Fabric 123 — Items_CreateApacheAirflowJob

Sibling 123 adds a brand-new Apache Airflow job to the workspace; this operation removes an existing one.

Choose Fabric 123 when: a new Apache Airflow job needs to be added to the workspace.
Choose this operation when: a specific Apache Airflow job needs to be removed from the workspace.

### Fabric 131 — Items_GetApacheAirflowJob

Sibling 131 only reads the properties of one Apache Airflow job, changing nothing; this operation removes that job.

Choose Fabric 131 when: details about a specific Apache Airflow job are needed without removing it.
Choose this operation when: the specific Apache Airflow job itself needs to be removed.

### Fabric 132 — Items_UpdateApacheAirflowJob

Sibling 132 changes the display name or description of an existing Apache Airflow job but leaves it in place; this operation removes the job entirely.

Choose Fabric 132 when: an existing Apache Airflow job's display name or description needs to change, while the job itself stays.
Choose this operation when: the Apache Airflow job needs to be removed rather than changed.

### Fabric 145 — Items_GetApacheAirflowJobDefinition

Sibling 145 only reads the definition payload of an Apache Airflow job, changing nothing; this operation removes the job itself.

Choose Fabric 145 when: the configuration payload of a specific Apache Airflow job needs to be retrieved without removing it.
Choose this operation when: the Apache Airflow job needs to be removed.

### Fabric 146 — Items_UpdateApacheAirflowJobDefinition

Sibling 146 replaces the definition payload of an Apache Airflow job but keeps the job itself; this operation removes the job entirely.

Choose Fabric 146 when: the definition of an existing Apache Airflow job needs to be replaced, while the job stays in place.
Choose this operation when: the Apache Airflow job needs to be removed rather than reconfigured.
