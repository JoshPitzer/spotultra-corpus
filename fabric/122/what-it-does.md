---
plane: Fabric
spotultra_id: "122"
operation_id: Items_ListApacheAirflowJobs
capability: apache-airflow-job/apache-airflow-job/list
method: GET
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 122 — Items_ListApacheAirflowJobs

## Operation

GET `/v1/workspaces/{workspaceId}/apacheAirflowJobs` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns every Apache Airflow job that exists in a given Fabric workspace. It is a straightforward inventory read: point it at a workspace ID and it returns the Apache Airflow job items found there, without needing to know any individual job's ID beforehand.

By default the listing is recursive, covering the workspace's folders and any nested folders inside it. A caller can narrow the search to a single folder with the `rootFolderId` parameter, or turn off recursion with the `recursive` parameter to see only the items directly in one folder rather than everything underneath it.

Because a workspace can hold many items, the results are paginated. Each response can carry a `continuationToken` (and a `continuationUri`) that the caller passes back on the next call to retrieve the following page; when there is nothing left to page through, that token is absent from the response.

## What it returns or changes

The response is a `value` array of Apache Airflow job objects. Each object carries the item's `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, any applied `tags`, its `defaultIdentity`, and its `sensitivityLabel` if one is set. The response also carries pagination fields, `continuationToken` and `continuationUri`, when more results remain.

Notable optional parameters: `recursive` controls whether nested folders are included (default true); `rootFolderId` restricts the listing to one folder and its contents; `continuationToken` retrieves the next page of a listing already in progress. This operation makes no change to tenant state — it is a read.

## Who can call it and at what scope

Results are caller-scoped to the single workspace named in the request, not tenant-wide: the caller must hold at least the *viewer* workspace role on that workspace to see its Apache Airflow jobs. The call requires the Workspace.Read.All or Workspace.ReadWrite.All delegated scope. Supported identities are a user, a Microsoft Entra service principal, or a managed identity.

## Limitations

The operation supports pagination for large result sets. It is subject to the Fabric service's shared rate limit; when exceeded, the service returns 429 with a `Retry-After` header stating how many seconds to wait before retrying. No preview/beta flag or plan restriction is stated in the spec or documentation.
