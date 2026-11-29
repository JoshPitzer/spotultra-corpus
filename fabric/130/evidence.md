---
plane: Fabric
spotultra_id: "130"
operation_id: Items_DeleteApacheAirflowJob
capability: apache-airflow-job/apache-airflow-job/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 130 — Items_DeleteApacheAirflowJob

## Spec source

`tools/sources/authoring/apache-airflow-job/actions/apache-airflow-job.json` — the operation located by `"x-spotultra-spotultra-id": "130"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/apache-airflow-job/actions/apache-airflow-job.json` (spec record)

Deletes the specified Apache Airflow job. (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}"]["delete"].summary`)
Permissions: the caller must have *write* permissions for the Apache Airflow job. (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}"]["delete"].description`)
Required Delegated Scopes: Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}"]["delete"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/apacheairflowjob/items/delete-apache-airflow-job

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
URI parameters: `workspaceId` (path, required); `apacheAirflowJobId` (path, required); `hardDelete` (query, boolean, optional — when `true`, the item is permanently deleted and cannot be recovered; when `false` or not specified, the item is soft-deleted if the item type supports it).
Responses: 200 OK means the request completed successfully, with no response body.
429 Too Many Requests is returned when the service rate limit is exceeded, with a `Retry-After` header.
Other status codes include the common error codes `ItemNotFound`, `InsufficientWorkspaceRole`, `FeatureNotAvailable` (soft deletion not available), `UnsupportedItemType` (soft deletion not supported by this item type), `TenantSwitchDisabled` (soft deletion disabled by the tenant admin), `InvalidTargetItemStateForSoftDeletion`, and `InvalidParentItemStateForSoftDeletion`.
