---
plane: Fabric
spotultra_id: "122"
operation_id: Items_ListApacheAirflowJobs
capability: apache-airflow-job/apache-airflow-job/list
method: GET
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 122 — Items_ListApacheAirflowJobs

## Spec source

`tools/sources/authoring/apache-airflow-job/actions/apache-airflow-job.json` — the operation located by `"x-spotultra-spotultra-id": "122"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/apache-airflow-job/actions/apache-airflow-job.json` (spec record)

Permissions: the caller must have a *viewer* workspace role. (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs"]["get"].description`)
Required Delegated Scopes: Workspace.Read.All or Workspace.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/apacheairflowjob/items/list-apache-airflow-jobs

Returns a list of Apache Airflow jobs from the specified workspace. This API supports pagination.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
URI parameters: `workspaceId` (path, required); `recursive` (query, boolean, optional — lists items in a folder and its nested folders when true, or just the folder when false; default is true); `rootFolderId` (query, uuid, optional — filters items to a specific root folder; if not provided the workspace is used as the root folder); `continuationToken` (query, string, optional — token for retrieving the next page of results).
200 OK response returns an `ApacheAirflowJobs` object: `value` (array of `ApacheAirflowJob`), `continuationToken`, `continuationUri`.
Each `ApacheAirflowJob` in the list carries: `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `tags`, `defaultIdentity`, `sensitivityLabel`.
429 Too Many Requests is returned when the service rate limit is exceeded, with a `Retry-After` header indicating how long to wait.
Other status codes include the common error code `InvalidItemType`.

## Upstream change

The spec copy was brought to `apacheAirflowJob/swagger.json` paths["/workspaces/{workspaceId}/apacheAirflowJobs"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[value].items.members[+logicalId]`
- `response.variants[200].members[value].items.members[+defaultIdentity.groupDetails.groupType]`
- `response.variants[200].members[value].items.members[+defaultIdentity.servicePrincipalDetails.aadAppId]`
- `response.variants[200].members[value].items.members[+defaultIdentity.servicePrincipalProfileDetails.parentPrincipal]`
- `response.variants[200].members[value].items.members[+defaultIdentity.userDetails.userPrincipalName]`
- `response.variants[200].discriminators`
