---
plane: Fabric
spotultra_id: "125"
operation_id: PoolManagement_Get_Airflow_Pool_Template_(beta)
capability: apache-airflow-job/pool-templates/get
method: GET
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/poolTemplates/{poolTemplateId}?beta=true
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 125 — PoolManagement_Get_Airflow_Pool_Template_(beta)

## 1. Confirming compute settings before use

An engineer wants to check a pool template's node size and scalability range before assigning it to a new Apache Airflow job. Fetching the pool template by ID returns those exact settings.

## 2. Troubleshooting scaling behavior

A workspace admin is investigating why an Apache Airflow job scaled up to a particular number of nodes and wants to see the pool template's configured minimum and maximum node counts. Retrieving the pool template by ID shows the scalability settings in effect.

## 3. Reviewing a template before deletion

Before removing a pool template, an admin wants to double-check its shutdown policy and Apache Airflow job version to make sure it's really the one that's no longer needed. Getting the pool template by ID confirms its details first.
