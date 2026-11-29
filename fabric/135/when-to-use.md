---
plane: Fabric
spotultra_id: "135"
operation_id: Requirements_List_Apache_Airflow_Job_Libraries_(beta)
capability: apache-airflow-job/environment/list-libraries
method: GET
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/environment/libraries?beta=true
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 135 — Requirements_List_Apache_Airflow_Job_Libraries_(beta)

## Use this when

- You want to confirm whether a specific Python package is already installed in an Apache Airflow job's environment before deploying new requirements.
- You need to check which version of a library is currently installed, so a DAG that depends on a particular version keeps working.
- You're troubleshooting a DAG import error and want to see the full list of libraries currently available in the environment.
- You want to know whether a library is a public PyPI package or an internally sourced one.
- You're documenting the current dependency set of an Apache Airflow job's environment for an audit or handoff.
- You need to page through a long list of installed libraries to get the complete inventory.
