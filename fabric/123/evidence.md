---
plane: Fabric
spotultra_id: "123"
operation_id: Items_CreateApacheAirflowJob
capability: apache-airflow-job/apache-airflow-job/create
method: POST
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 123 — Items_CreateApacheAirflowJob

## Spec source

`tools/sources/authoring/apache-airflow-job/actions/apache-airflow-job.json` — the operation located by `"x-spotultra-spotultra-id": "123"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/apache-airflow-job/actions/apache-airflow-job.json` (spec record)

Permissions: the caller must have a *contributor* workspace role. (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs"]["post"].description`)
Required Delegated Scopes: Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs"]["post"].description`)
Limitations: to create an Apache Airflow job, the workspace must be on a supported Fabric capacity. (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/apacheairflowjob/items/create-apache-airflow-job

Creates an Apache Airflow job in the specified workspace. This API supports long running operations (LRO).
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
URI parameters: `workspaceId` (path, required).
Request body (`CreateApacheAirflowJobRequest`): `displayName` (required — must follow item-type naming rules); `description` (optional, maximum length 256 characters); `folderId` (optional — if not specified or null, the job is created with the workspace as its folder); `definition` (optional — an `ApacheAirflowJobDefinition` public definition payload made of `parts`); `sensitivityLabelSettings` (optional).
Responses: 201 Created returns the new `ApacheAirflowJob` object; 202 Accepted means provisioning is in progress, returned with `Location`, `x-ms-operation-id`, and `Retry-After` headers, consistent with the operation's long-running-operation support.
429 Too Many Requests is returned when the service rate limit is exceeded, with a `Retry-After` header.
Other status codes include the common error codes `InvalidItemType`, `ItemDisplayNameAlreadyInUse`, and `CorruptedPayload`.

## Upstream change

The spec copy was brought to `apacheAirflowJob/swagger.json` paths["/workspaces/{workspaceId}/apacheAirflowJobs"].post in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[201].members[+logicalId]`
- `response.variants[201].members[+defaultIdentity.groupDetails.groupType]`
- `response.variants[201].members[+defaultIdentity.servicePrincipalDetails.aadAppId]`
- `response.variants[201].members[+defaultIdentity.servicePrincipalProfileDetails.parentPrincipal]`
- `response.variants[201].members[+defaultIdentity.userDetails.userPrincipalName]`
- `response.variants[201].discriminators`
