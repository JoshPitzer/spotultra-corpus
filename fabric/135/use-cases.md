---
plane: Fabric
spotultra_id: "135"
operation_id: Requirements_List_Apache_Airflow_Job_Libraries_(beta)
capability: apache-airflow-job/environment/list-libraries
method: GET
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/environment/libraries?beta=true
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 135 — Requirements_List_Apache_Airflow_Job_Libraries_(beta)

## 1. Checking before deploying new requirements

Before deploying an updated requirements file, an engineer wants to know what is already installed so they don't duplicate or conflict with an existing package. They list the environment's libraries to see the current names and versions.

## 2. Diagnosing an import error in a DAG

A DAG fails with an import error for a library the team assumed was installed. They list the environment's libraries to confirm whether the package is present and, if so, which version, narrowing down whether the problem is a missing dependency or something else.

## 3. Documenting an environment's dependencies

A team preparing to hand off an Apache Airflow job to another group wants a record of exactly which libraries, and which versions, the environment currently has installed. They list the environment's libraries, paging through the full set if needed, to produce that record.
