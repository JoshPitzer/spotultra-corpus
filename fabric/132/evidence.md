---
plane: Fabric
spotultra_id: "132"
operation_id: Items_UpdateApacheAirflowJob
capability: apache-airflow-job/apache-airflow-job/update
method: PATCH
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 132 — Items_UpdateApacheAirflowJob

## Spec source

`tools/sources/authoring/apache-airflow-job/actions/apache-airflow-job.json` — the operation located by `"x-spotultra-spotultra-id": "132"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/apache-airflow-job/actions/apache-airflow-job.json` (spec record)

Updates the properties of the specified Apache Airflow job. (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}"]["patch"].summary`)
Permissions: the caller must have *read and write* permissions for the Apache Airflow job. (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}"]["patch"].description`)
Required Delegated Scopes: Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}"]["patch"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/apacheairflowjob/items/update-apache-airflow-job

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
URI parameters: `workspaceId` (path, required); `apacheAirflowJobId` (path, required).
Request body (`UpdateApacheAirflowJobRequest`): `displayName` (optional — must follow item-type naming rules); `description` (optional, maximum length 256 characters).
200 OK response returns the updated `ApacheAirflowJob` object.
429 Too Many Requests is returned when the service rate limit is exceeded, with a `Retry-After` header.
Other status codes include the common error codes `ItemNotFound` and `InvalidRequest` (invalid update request).

## Upstream change

The spec copy was brought to `apacheAirflowJob/swagger.json` paths["/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}"].patch in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+logicalId]`
- `response.variants[200].members[+defaultIdentity.groupDetails.groupType]`
- `response.variants[200].members[+defaultIdentity.servicePrincipalDetails.aadAppId]`
- `response.variants[200].members[+defaultIdentity.servicePrincipalProfileDetails.parentPrincipal]`
- `response.variants[200].members[+defaultIdentity.userDetails.userPrincipalName]`
- `response.variants[200].discriminators`
