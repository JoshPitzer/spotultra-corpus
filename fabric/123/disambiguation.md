---
plane: Fabric
spotultra_id: "123"
operation_id: Items_CreateApacheAirflowJob
capability: apache-airflow-job/apache-airflow-job/create
method: POST
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 123 — Items_CreateApacheAirflowJob

## Commonly confused with

### Fabric 122 — Items_ListApacheAirflowJobs

Sibling 122 only reads and returns the Apache Airflow jobs that already exist in a workspace; this operation adds a brand-new job to the workspace.

Choose Fabric 122 when: the existing Apache Airflow jobs in a workspace need to be seen or enumerated.
Choose this operation when: a new Apache Airflow job needs to be created in the workspace.

### Fabric 130 — Items_DeleteApacheAirflowJob

Sibling 130 removes an existing, already-identified Apache Airflow job; this operation adds a new one.

Choose Fabric 130 when: a specific Apache Airflow job needs to be removed from the workspace.
Choose this operation when: a new Apache Airflow job needs to be added to the workspace.

### Fabric 131 — Items_GetApacheAirflowJob

Sibling 131 only reads the properties of one Apache Airflow job that already exists; this operation brings a new job into existence.

Choose Fabric 131 when: details about an already-existing Apache Airflow job are needed.
Choose this operation when: an Apache Airflow job that doesn't exist yet needs to be created.

### Fabric 132 — Items_UpdateApacheAirflowJob

Sibling 132 changes the display name or description of an Apache Airflow job that already exists; this operation creates the job in the first place.

Choose Fabric 132 when: the display name or description of an already-existing Apache Airflow job needs to change.
Choose this operation when: the Apache Airflow job does not exist yet and needs to be created.

### Fabric 145 — Items_GetApacheAirflowJobDefinition

Sibling 145 reads the definition payload of an Apache Airflow job that already exists; this operation creates the job, optionally supplying its initial definition as part of that creation.

Choose Fabric 145 when: the configuration payload of an already-existing Apache Airflow job needs to be retrieved.
Choose this operation when: the Apache Airflow job doesn't exist yet and needs to be created, whether empty or with an initial definition.

### Fabric 146 — Items_UpdateApacheAirflowJobDefinition

Sibling 146 replaces the definition payload of an Apache Airflow job that already exists; this operation creates the job itself, with its definition supplied only at creation time if desired.

Choose Fabric 146 when: the definition of an already-existing Apache Airflow job needs to be replaced.
Choose this operation when: the Apache Airflow job doesn't exist yet and needs to be created.
