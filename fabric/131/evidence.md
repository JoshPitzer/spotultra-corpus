---
plane: Fabric
spotultra_id: "131"
operation_id: Items_GetApacheAirflowJob
capability: apache-airflow-job/apache-airflow-job/get
method: GET
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 131 — Items_GetApacheAirflowJob

## Spec source

`tools/sources/authoring/apache-airflow-job/actions/apache-airflow-job.json` — the operation located by `"x-spotultra-spotultra-id": "131"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/apache-airflow-job/actions/apache-airflow-job.json` (spec record)

Returns properties of the specified Apache Airflow job. (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}"]["get"].summary`)
Permissions: the caller must have *read* permissions for the Apache Airflow job. (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}"]["get"].description`)
Required Delegated Scopes: Item.Read.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/apacheairflowjob/items/get-apache-airflow-job

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
URI parameters: `workspaceId` (path, required); `apacheAirflowJobId` (path, required).
200 OK response returns an `ApacheAirflowJob` object with fields: `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `tags`, `defaultIdentity`, `sensitivityLabel`.
429 Too Many Requests is returned when the service rate limit is exceeded, with a `Retry-After` header.
Other status codes include the common error code `ItemNotFound`.

## Upstream change

The spec copy was brought to `apacheAirflowJob/swagger.json` paths["/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+logicalId]`
- `response.variants[200].members[+defaultIdentity.groupDetails.groupType]`
- `response.variants[200].members[+defaultIdentity.servicePrincipalDetails.aadAppId]`
- `response.variants[200].members[+defaultIdentity.servicePrincipalProfileDetails.parentPrincipal]`
- `response.variants[200].members[+defaultIdentity.userDetails.userPrincipalName]`
- `response.variants[200].discriminators`
