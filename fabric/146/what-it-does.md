---
plane: Fabric
spotultra_id: "146"
operation_id: Items_UpdateApacheAirflowJobDefinition
capability: apache-airflow-job/apache-airflow-job/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 146 — Items_UpdateApacheAirflowJobDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/updateDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation overrides the full definition of an existing Apache Airflow job — its underlying Airflow and compute configuration — replacing it wholesale with a new definition supplied in the request. It is the counterpart to retrieving a job's definition: rather than reading the current configuration, it writes a new one over the job identified by its ID.

The caller supplies a required `definition`, made of one or more parts (each with a path, an encoded payload, and a payload type), which becomes the job's new configuration. An optional `updateMetadata` flag controls whether, when a `.platform` file is included among the definition's parts, the item's own metadata is refreshed from that file's contents as part of the same call. Overriding a job's definition does not affect its sensitivity label, which is tracked separately.

Because applying a new definition can take time, this operation supports long-running operations: it can return a 202 Accepted with a `Location`, an `x-ms-operation-id`, and a `Retry-After` header, meaning the update is still in progress and its outcome should be checked later using the returned operation reference.

## What it returns or changes

On success this operation replaces the named Apache Airflow job's entire configuration content with the supplied definition. A 200 OK response confirms the update completed; a 202 Accepted response means the update is still being applied. The job's sensitivity label is explicitly unaffected by this operation.

The one notable optional parameter, `updateMetadata`, decides whether a `.platform` file included in the definition's parts is also used to refresh the item's own metadata as part of the same call.

## Who can call it and at what scope

The effect is scoped to the single item named in the request, not tenant-wide: the caller must have *read and write* permissions for that specific Apache Airflow job. The call requires the Item.ReadWrite.All delegated scope. Supported identities are a user, a Microsoft Entra service principal, or a managed identity.

## Limitations

The operation is subject to the Fabric service's shared rate limit, returning 429 with a `Retry-After` header when exceeded. Calling this on an item type that doesn't support definition updates returns `OperationNotSupportedForItem`; supplying a malformed definition returns `CorruptedPayload`. No preview/beta flag or plan restriction is stated in the spec or documentation. To keep a job on the starter pool, send `computePool` `StarterPool` in its compute properties. An update that named the pool only by `poolId` or `poolName` moved the job to an always-on pool. Fabric refused to move the job updated by `poolId` back. Another `airflowEnvironment` is refused.
