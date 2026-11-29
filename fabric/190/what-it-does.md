---
plane: Fabric
spotultra_id: "190"
operation_id: Items_ListDataBuildToolJobs
capability: data-factory/data-build-tool-job/list
method: GET
path: /v1/workspaces/{workspaceId}/dataBuildToolJobs
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 190 — Items_ListDataBuildToolJobs

## Operation

GET `/v1/workspaces/{workspaceId}/dataBuildToolJobs` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the list of DataBuildToolJob items that exist in a specified Fabric workspace. A DataBuildToolJob is a Fabric item type, currently in preview, that represents a dbt (data build tool) job used in CI/CD data-transformation scenarios.

By default the list includes every DataBuildToolJob in the workspace, including those inside nested folders, because the `recursive` parameter defaults to true. The caller can narrow the listing to a single folder by passing `rootFolderId`, or turn off recursion to see only items directly in a folder.

Because the workspace can contain many DataBuildToolJob items, the response supports pagination: a `continuationToken` and `continuationUri` are returned when more results remain, and the caller passes the token back on the next call to retrieve the next page.

## What it returns or changes

The response is a `DataBuildToolJobs` object containing a `value` array of `DataBuildToolJob` items. Each item carries its id, displayName, description, item type, workspaceId, folderId, applied tags, default identity, sensitivity label, and a `properties.oneLakeRootPath` — the OneLake path to the job's root directory. The optional `recursive` and `rootFolderId` query parameters change which items are included in the list; `continuationToken` changes which page of results is returned. This is a read operation: no tenant state changes.

## Who can call it and at what scope

Results are scoped to the single workspace named in the path — the caller sees only the DataBuildToolJob items in that workspace, not tenant-wide. The caller must hold at least a *viewer* workspace role for that workspace. The required delegated scope is Workspace.Read.All or Workspace.ReadWrite.All. Supported identities are Microsoft Entra users, service principals, and managed identities.

## Limitations

DataBuildToolJob is currently in Preview. The endpoint is subject to the service's rate limit; when exceeded, a 429 response is returned with a `Retry-After` header. Results are paginated via `continuationToken`/`continuationUri`.
