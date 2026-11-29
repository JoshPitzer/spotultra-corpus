---
plane: Fabric
spotultra_id: "145"
operation_id: Items_GetApacheAirflowJobDefinition
capability: apache-airflow-job/apache-airflow-job/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 145 — Items_GetApacheAirflowJobDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/getDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation retrieves the full public definition of one specific Apache Airflow job — the underlying configuration content that drives the job, rather than just its summary properties like name and description. The definition comes back as one or more named parts, each holding an encoded payload, similar in shape to the files that make up the job's configuration (for example its Airflow properties and compute properties).

An optional `format` parameter lets the caller request the definition in a particular format; if omitted, the job's default definition format is used. Notably, the sensitivity label applied to the job is not part of the definition returned by this operation — sensitivity labeling is tracked separately from the job's content.

Because assembling and returning a definition can take time, this operation supports long-running operations: it can return a 202 Accepted with a `Location`, an `x-ms-operation-id`, and a `Retry-After` header, meaning retrieval is still in progress and the result should be checked later using the returned operation reference.

## What it returns or changes

The response is an `ApacheAirflowJobDefinitionResponse` containing a `definition`, itself a set of `parts` — each part has a `path` (its file-like location within the definition), a `payload` (its encoded content), and a `payloadType`. Although this call is invoked with an HTTP POST and can trigger a long-running operation, it retrieves the job's definition rather than altering it; the job's configuration is unchanged by calling this operation.

The one optional parameter, `format`, changes the encoding or shape of the definition returned, not its content.

## Who can call it and at what scope

The effect is scoped to the single item named in the request, not tenant-wide: the caller must have *read and write* permissions for that specific Apache Airflow job. The call requires the Item.ReadWrite.All delegated scope. Supported identities are a user, a Microsoft Entra service principal, or a managed identity.

## Limitations

The sensitivity label is explicitly excluded from the definition this operation returns. The operation is subject to the Fabric service's shared rate limit, returning 429 with a `Retry-After` header when exceeded. Calling this on an item type that doesn't support definition retrieval returns `OperationNotSupportedForItem`. No preview/beta flag or plan restriction is stated in the spec or documentation.
