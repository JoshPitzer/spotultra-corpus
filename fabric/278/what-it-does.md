---
plane: Fabric
spotultra_id: "278"
operation_id: Items_ListEventhouses
capability: eventhouse/eventhouse/list
method: GET
path: /v1/workspaces/{workspaceId}/eventhouses
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 278 — Items_ListEventhouses

## Operation

GET `/v1/workspaces/{workspaceId}/eventhouses` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the list of eventhouse items that exist in a specified Fabric workspace. An eventhouse is a Fabric item that hosts one or more KQL databases for real-time data ingestion and querying. Rather than returning one eventhouse, this call enumerates every eventhouse the caller can see in the workspace (or in a folder within it), giving back each item's identity, display name, description, and eventhouse-specific properties in a single response.

The results can be scoped to a specific folder and its nested folders using the `recursive` and `rootFolderId` parameters, or narrowed to just the top level of a folder. Because a workspace can contain many eventhouses, the response is paginated: when more results remain, the response carries a continuation token or URI that the caller passes back to retrieve the next page.

## What it returns or changes

Each entry in the returned list is an eventhouse object carrying its item ID, display name, description, workspace ID, folder ID, item type, any applied tags, its default identity, and any sensitivity label. Eventhouse-specific properties include the `queryServiceUri` and `ingestionServiceUri` used to reach the eventhouse's Kusto endpoints, the list of KQL database item IDs that belong to it, and its `minimumConsumptionUnits` setting. The optional `recursive` parameter (default true) controls whether nested folders are included; `rootFolderId` filters to a specific folder; `continuationToken` pages through results when the list is large. This is a read-only call — it does not modify tenant state.

## Who can call it and at what scope

Results are scoped to the workspace named in the request — the caller sees the eventhouses visible in that one workspace, not tenant-wide. The caller must hold at least the *viewer* role on the workspace, and the request must carry the Workspace.Read.All or Workspace.ReadWrite.All delegated scope. Both user identities and service principals or managed identities are supported.

## Limitations

The endpoint is subject to the service's rate limiting: exceeding it returns a 429 response with a `Retry-After` header indicating the wait time. Large result sets are paginated rather than returned in a single page. None stated beyond rate limiting and pagination.
