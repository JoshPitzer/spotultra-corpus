---
plane: Fabric
spotultra_id: "133"
operation_id: Compute_Get_Apache_Airflow_Job_Compute_(beta)
capability: apache-airflow-job/environment/get-compute
method: GET
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/environment/compute?beta=true
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 133 — Compute_Get_Apache_Airflow_Job_Compute_(beta)

## Spec source

`tools/sources/authoring/apache-airflow-job/actions/environment.json` — the operation located by `"x-spotultra-spotultra-id": "133"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/apache-airflow-job/actions/environment.json` (spec record)

Returns the compute configuration for the specified Apache Airflow job environment. (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/environment/compute?beta=true"]["get"].summary`)
Permissions: the caller must have read permissions for the Apache Airflow job. (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/environment/compute?beta=true"]["get"].description`)
Required Delegated Scopes: Item.Read.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/environment/compute?beta=true"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/apacheairflowjob/compute/get-apache-airflow-job-compute(beta)

Note: this API is part of a Beta release, provided for evaluation and development purposes only, not recommended for production use.
Callers must specify `true` for the `beta` query parameter.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/environment/compute?beta={beta}`.
Response `AirflowComputeResponse` includes `poolTemplateId`, `poolTemplateName`, `nodeSize` (`NodeSize`: Small or Large), `computeScalability` (`minNodeCount`/`maxNodeCount`, starter responses can report three nodes), `apacheAirflowJobVersion`, `apacheAirflowJobVersionDetails` (`apacheAirflowVersion`, `pythonVersion`), `availabilityZones` (`AvailabilityZonesStatus`: Enabled or Disabled), and `shutdownPolicy` (`ShutdownPolicy`: AlwaysOn or OneHourInactivity).
Sample response: a 200 `AirflowComputeResponse` object carrying `poolTemplateId` (uuid string), `poolTemplateName` (string), `nodeSize` (string), `computeScalability` (integer `minNodeCount` and `maxNodeCount`), `apacheAirflowJobVersion` (string), `apacheAirflowJobVersionDetails` (string `apacheAirflowVersion` and `pythonVersion`), `availabilityZones` (string) and `shutdownPolicy` (string), all of which the contract marks as optional.
Error responses: 429 Too Many Requests (with `Retry-After` header); other error codes include ItemNotFound and Forbidden.

## Starter compute response bounds

The response node minimum is three, matching observed starter configurations. The separate custom pool-template creation schema keeps its existing input constraints. This readback metadata correction does not establish a cause for a compute-update timeout.

See https://learn.microsoft.com/en-us/fabric/data-factory/apache-airflow-compute for the documented three-node base configuration.
