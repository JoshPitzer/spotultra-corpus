---
plane: Fabric
spotultra_id: "131"
operation_id: Items_GetApacheAirflowJob
capability: apache-airflow-job/apache-airflow-job/get
method: GET
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 131 — Items_GetApacheAirflowJob

## Operation

GET `/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the properties of one specific Apache Airflow job, identified by its ID within a workspace. It is the single-item counterpart to listing: rather than returning every job in a workspace, it returns exactly one job's details when both the workspace ID and the job's own ID are already known.

There are no optional parameters — the request is simply the workspace and the job, and the response is that one job's properties.

## What it returns or changes

The response is a single Apache Airflow job object carrying its `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, any applied `tags`, its `defaultIdentity`, and its `sensitivityLabel` if one is set. This operation makes no change to tenant state — it is a read.

## Who can call it and at what scope

Results are scoped to the single item named in the request, not tenant-wide: the caller must have *read* permissions for that specific Apache Airflow job. The call requires the Item.Read.All or Item.ReadWrite.All delegated scope. Supported identities are a user, a Microsoft Entra service principal, or a managed identity.

## Limitations

The operation is subject to the Fabric service's shared rate limit; when exceeded, the service returns 429 with a `Retry-After` header. Requesting a job that doesn't exist, or that the caller can't see, returns `ItemNotFound`. No preview/beta flag or plan restriction is stated in the spec or documentation.
