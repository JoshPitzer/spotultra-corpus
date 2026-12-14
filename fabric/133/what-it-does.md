---
plane: Fabric
spotultra_id: "133"
operation_id: Compute_Get_Apache_Airflow_Job_Compute_(beta)
capability: apache-airflow-job/environment/get-compute
method: GET
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/environment/compute?beta=true
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 133 — Compute_Get_Apache_Airflow_Job_Compute_(beta)

## Operation

GET `/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/environment/compute?beta=true` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation reads back the compute configuration currently applied to a specific Apache Airflow job's environment. It reports the pool template the environment runs on, the node size selected for that pool, and the scalability range configured for the environment's worker nodes.

It also reports which Apache Airflow job version the environment is running, broken down into the underlying Apache Airflow engine version and the Python version, along with whether availability zones are enabled and what shutdown policy applies when the environment sits idle.

Because it only reads configuration, calling it has no side effects on the environment or the job — it is the way to inspect the compute an environment is using without changing anything about it.

## What it returns or changes

The response includes `poolTemplateId` and `poolTemplateName` identifying the compute pool template, `nodeSize` (Small or Large), and `computeScalability` giving `minNodeCount` and `maxNodeCount` (starter configurations may report three nodes). It also returns `apacheAirflowJobVersion` and `apacheAirflowJobVersionDetails` (the Apache Airflow engine version and Python version), `availabilityZones` status (Enabled or Disabled), and `shutdownPolicy` (AlwaysOn or OneHourInactivity). Beyond the workspace and job path identifiers, the only required input is the `beta` query parameter, which must be set to `true`.

## Who can call it and at what scope

Results are caller-scoped to the single Apache Airflow job identified in the request, not tenant-wide: the caller must have read permissions for that specific item. The required delegated scopes are Item.Read.All or Item.ReadWrite.All. Both user identities and service principal/managed identities are supported.

## Limitations

This API is part of a Beta release, provided for evaluation and development only, and is not recommended for production use; it may change based on feedback. The `beta` query parameter must be explicitly set to `true` to call it. The service enforces a rate limit, returning a 429 response with a `Retry-After` header when exceeded. No other limitations are stated.
