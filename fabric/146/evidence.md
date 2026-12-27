---
plane: Fabric
spotultra_id: "146"
operation_id: Items_UpdateApacheAirflowJobDefinition
capability: apache-airflow-job/apache-airflow-job/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 146 — Items_UpdateApacheAirflowJobDefinition

## Spec source

`tools/sources/authoring/apache-airflow-job/actions/apache-airflow-job.json` — the operation located by `"x-spotultra-spotultra-id": "146"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/apache-airflow-job/actions/apache-airflow-job.json` (spec record)

Updating an Apache Airflow job's definition does not affect its sensitivity label. (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/updateDefinition"]["post"].description`)
Permissions: the caller must have *read and write* permissions for the Apache Airflow job. (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/updateDefinition"]["post"].description`)
Required Delegated Scopes: Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/updateDefinition"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/apacheairflowjob/items/update-apache-airflow-job-definition

Overrides the definition for the specified Apache Airflow job. This API supports long running operations (LRO).
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
URI parameters: `workspaceId` (path, required); `apacheAirflowJobId` (path, required); `updateMetadata` (query, boolean, optional — when set to true and a `.platform` file is provided as part of the definition, the item's metadata is updated using the metadata in that `.platform` file).
Request body (`UpdateApacheAirflowJobDefinitionRequest`): `definition` (required — an `ApacheAirflowJobDefinition` made of `parts`, each with a `path`, `payload`, and `payloadType`).
Responses: 200 OK means the request completed successfully with no body shown; 202 Accepted means the update is in progress, returned with `Location`, `x-ms-operation-id`, and `Retry-After` headers.
429 Too Many Requests is returned when the service rate limit is exceeded, with a `Retry-After` header.
Other status codes include the common error codes `OperationNotSupportedForItem` and `CorruptedPayload`.

## Service behaviour

On 2026-12-23 and 2026-12-24 (UTC), in a development tenant, updates of jobs on the starter pool that sent only an all-zero pool ID, or only the starter pool's name, were accepted, and the compute settings then showed an always-on pool. For the job updated by pool ID, sending the original compute settings back was refused with 400 `ErrorUpdatingAirflowIntegrationRuntime`, which says that going from a custom pool to the starter pool is not supported. An update with the compute pool given as `StarterPool` kept the starter pool. Another Airflow environment was refused with the same error code.
