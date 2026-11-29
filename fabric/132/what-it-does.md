---
plane: Fabric
spotultra_id: "132"
operation_id: Items_UpdateApacheAirflowJob
capability: apache-airflow-job/apache-airflow-job/update
method: PATCH
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 132 — Items_UpdateApacheAirflowJob

## Operation

PATCH `/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation changes the surface-level properties of an Apache Airflow job that already exists — its display name, its description, or both — identified by the job's ID within a workspace. It is a targeted rename-or-redescribe operation: it does not touch the job's underlying Airflow or compute configuration, only its item metadata.

Either field can be supplied on its own or together; whichever fields are included in the request body are the ones that change.

## What it returns or changes

On success this operation changes the `displayName` and/or `description` of the named Apache Airflow job, and returns the updated `ApacheAirflowJob` object reflecting the new values, plus the item's other current properties (`id`, `type`, `workspaceId`, and so on). Nothing else about the job — its folder, tags, definition, or sensitivity label — is altered by this operation.

Notable optional request fields: `displayName` renames the job (subject to item-type naming rules); `description` replaces the job's description, up to 256 characters.

## Who can call it and at what scope

The effect is scoped to the single item named in the request, not tenant-wide: the caller must have *read and write* permissions for that specific Apache Airflow job. The call requires the Item.ReadWrite.All delegated scope. Supported identities are a user, a Microsoft Entra service principal, or a managed identity.

## Limitations

The operation is subject to the Fabric service's shared rate limit; when exceeded, the service returns 429 with a `Retry-After` header. Updating a job that doesn't exist returns `ItemNotFound`; supplying an invalid update (for example a display name that breaks naming rules) returns `InvalidRequest`. No preview/beta flag or plan restriction is stated in the spec or documentation.
