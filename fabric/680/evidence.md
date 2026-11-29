---
plane: Fabric
spotultra_id: "680"
operation_id: Compute_Update_Apache_Airflow_Job_Compute_(beta)
capability: apache-airflow-job/environment/update-apache-airflow-job-compute
method: POST
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/environment/updateCompute?beta=true
host: api.fabric.microsoft.com
is_write: true
document: evidence
---
# Fabric 680 — Compute_Update_Apache_Airflow_Job_Compute_(beta)

## Spec source

`tools/sources/authoring/apache-airflow-job/actions/environment.json` — the operation located by `"x-spotultra-spotultra-id": "680"` on the Fabric plane.

## Fabric REST API specification

Pinned commit `6bc50a0b1502fce598bb0257fc077be07c7e2279` of
`https://github.com/microsoft/fabric-rest-api-specs`, file `apacheAirflowJob/swagger.json`, path
key
`/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/environment/updateCompute?beta=true`,
operation `Compute_Update_Apache_Airflow_Job_Compute_(beta)`.

"Updates the compute configuration for an Apache Airflow job environment."

"> [!NOTE] > This API is part of a Beta release and is provided for evaluation and development
purposes only. It may change based on feedback and is not recommended for production use."

## Application-owned decisions

The `beta` query member is fixed application policy, not a free choice: the pinned source itself
requires exactly `true` (description: "callers must specify `true` as the value for the query
parameter `beta`", with the parameter's own `default: true`). The value directory instructs the
agent form to send `true` on every call and never exposes `false`. The request body is captured
from this operation's own `AirflowEnvironmentComputeRequest`, not borrowed from any GET
compute-status response.

Execution identity `either`: the pinned source's own identity-support table states User `Yes`
and Service principal/Managed identities `Yes`.

## Source truth versus application policy

The method, path, operation ID, parameters, request body, and response shape above are
Microsoft's own published interface, captured verbatim from the pinned specification. The
plane/id allocation, the derived `x-spotultra-operation` slug, the execution-identity
classification, and any decision listed above are application-owned, grounded in the pinned
source and recorded here rather than left implicit.
