---
plane: Fabric
spotultra_id: "123"
operation_id: Items_CreateApacheAirflowJob
capability: apache-airflow-job/apache-airflow-job/create
method: POST
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 123 — Items_CreateApacheAirflowJob

## Operation

POST `/v1/workspaces/{workspaceId}/apacheAirflowJobs` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation creates a brand-new Apache Airflow job item inside a Fabric workspace. At minimum it needs a display name for the job; the job is created empty unless a definition payload is supplied at the same time.

A caller can optionally hand it a `folderId` to place the new job inside a specific folder rather than at the workspace root, a `description` up to 256 characters, and a `definition` — the job's public definition made up of one or more parts (for example, the Airflow properties and compute properties files) — so the job is created already configured. A `sensitivityLabelSettings` block can also be supplied to apply a sensitivity label at creation time.

Because provisioning a new item can take time, this operation supports long-running operations: rather than always finishing synchronously, it can return a 202 Accepted with a `Location`, an `x-ms-operation-id`, and a `Retry-After` header, meaning the creation is still in progress and its outcome should be checked later using the returned operation reference.

## What it returns or changes

On success this operation adds a new Apache Airflow job to the workspace's item inventory. A 201 Created response returns the newly created `ApacheAirflowJob` object, including its generated `id`, `displayName`, `description`, `type`, `workspaceId`, and `sensitivityLabel` if one was applied. A 202 Accepted response means the job is still being provisioned.

Notable optional request fields: `folderId` places the job in a specific folder instead of the workspace root; `definition` supplies the job's initial configuration payload instead of leaving it empty; `sensitivityLabelSettings` applies a sensitivity label as part of creation.

## Who can call it and at what scope

The effect is scoped to the single workspace named in the request, not tenant-wide: the caller must hold at least the *contributor* workspace role on that workspace. The call requires the Item.ReadWrite.All delegated scope. Supported identities are a user, a Microsoft Entra service principal, or a managed identity.

## Limitations

The workspace must be on a supported Fabric capacity for a job to be created; creation attempted on an unsupported capacity fails. The operation is subject to the Fabric service's shared rate limit, returning 429 with a `Retry-After` header when exceeded. Creation can fail with `ItemDisplayNameAlreadyInUse` if the display name is already taken, or `CorruptedPayload` if a supplied definition is malformed.
