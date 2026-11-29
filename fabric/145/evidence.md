---
plane: Fabric
spotultra_id: "145"
operation_id: Items_GetApacheAirflowJobDefinition
capability: apache-airflow-job/apache-airflow-job/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 145 — Items_GetApacheAirflowJobDefinition

## Spec source

`tools/sources/authoring/apache-airflow-job/actions/apache-airflow-job.json` — the operation located by `"x-spotultra-spotultra-id": "145"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/apache-airflow-job/actions/apache-airflow-job.json` (spec record)

When you get an Apache Airflow job's public definition, the sensitivity label is not a part of the definition. (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/getDefinition"]["post"].description`)
Permissions: the caller must have *read and write* permissions for the Apache Airflow job. (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/getDefinition"]["post"].description`)
Required Delegated Scopes: Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/getDefinition"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/apacheairflowjob/items/get-apache-airflow-job-definition

Returns the specified Apache Airflow job public definition. This API supports long running operations (LRO).
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
URI parameters: `workspaceId` (path, required); `apacheAirflowJobId` (path, required); `format` (query, string, optional — the format of the definition; if not provided, the default Apache Airflow job definition format is used).
Responses: 200 OK returns an `ApacheAirflowJobDefinitionResponse` containing a `definition` (an `ApacheAirflowJobDefinition` made of `parts`, each with a `path`, `payload`, and `payloadType`); 202 Accepted means retrieving the definition is in progress, returned with `Location`, `x-ms-operation-id`, and `Retry-After` headers.
429 Too Many Requests is returned when the service rate limit is exceeded, with a `Retry-After` header.
Other status codes include the common error code `OperationNotSupportedForItem`.

## Effect — non-mutating POST

This operation is a definition retrieval: it returns the definition the item already holds, and
no request member it accepts changes stored state. Its POST verb, and any long-running-operation
lifecycle it uses to deliver that answer, do not make it a write.

The captured source therefore declares `x-spotultra-effect: "read"` on this operation and the
contract carries top-level `effect: "read"`, exactly as the two inherited controls fabric/14 and
fabric/464 already do. The classification is declared per operation from that operation's own
evidence; it is never inferred from the HTTP method, and no other POST is reclassified by it.

Nothing else about this operation changes. The method, path, host, execution identity, request
members, response variants, lifecycle and pagination are all exactly as they were.
