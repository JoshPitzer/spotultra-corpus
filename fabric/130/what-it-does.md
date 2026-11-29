---
plane: Fabric
spotultra_id: "130"
operation_id: Items_DeleteApacheAirflowJob
capability: apache-airflow-job/apache-airflow-job/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 130 — Items_DeleteApacheAirflowJob

## Operation

DELETE `/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation removes one specific Apache Airflow job, identified by its ID, from a workspace. The workspace ID and the job's own ID must both be known and supplied — this operation acts on exactly one job, never on a whole workspace or folder of jobs.

By default the removal is a soft delete when the item type supports it, meaning the job can potentially be recovered afterward. Passing `hardDelete=true` instead permanently deletes the job, and that permanent deletion cannot be undone.

## What it returns or changes

On success this operation removes the named Apache Airflow job from the workspace's item inventory — a 200 OK response with no body confirms the deletion. The tenant-state change is scoped to that single item: the workspace itself and its other items are unaffected.

The one notable optional parameter, `hardDelete`, decides the nature of the change: left at its default (`false` or omitted), the job is soft-deleted where the item type supports it; set to `true`, the job is permanently and irrecoverably deleted.

## Who can call it and at what scope

The effect is scoped to the single item and workspace named in the request, not tenant-wide: the caller must have *write* permissions for that specific Apache Airflow job. The call requires the Item.ReadWrite.All delegated scope. Supported identities are a user, a Microsoft Entra service principal, or a managed identity.

## Limitations

Soft deletion depends on the item type supporting it, on the item being in a valid state for soft deletion, and on the item's parent item being in an Active state; a tenant admin can also disable soft deletion tenant-wide, which surfaces as `TenantSwitchDisabled`. The operation is subject to the Fabric service's shared rate limit, returning 429 with a `Retry-After` header when exceeded. Deleting a job that isn't found returns `ItemNotFound`; deleting without a sufficient workspace role returns `InsufficientWorkspaceRole`.
