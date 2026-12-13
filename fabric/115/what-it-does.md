---
plane: Fabric
spotultra_id: "115"
operation_id: Items_ListAnomalyDetectors
capability: anomaly-detectors/anomaly-detector/list
method: GET
path: /v1/workspaces/{workspaceId}/anomalyDetectors
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 115 — Items_ListAnomalyDetectors

## Operation

GET `/v1/workspaces/{workspaceId}/anomalyDetectors` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the list of AnomalyDetector items that exist in one specified Fabric workspace. The caller supplies the workspace's ID, and the response is the set of AnomalyDetector items found in that workspace — it does not search or aggregate across other workspaces. AnomalyDetector item is currently in Preview.

By default the listing is recursive: it returns AnomalyDetector items in the workspace and in all of its nested folders. The caller can narrow the scope with the optional `rootFolderId` parameter, which limits results to a specific folder (and its nested folders, unless `recursive` is turned off) instead of the whole workspace, or set `recursive` to false to list only the items directly in the target folder. The operation supports pagination, so large result sets are returned a page at a time rather than all at once.

## What it returns or changes

The response is an `AnomalyDetectors` object whose `value` array holds one entry per AnomalyDetector item. Each entry includes the item's `id` (a UUID), `displayName`, `description`, `type` (always `AnomalyDetector` for this listing), `workspaceId`, and, when set, `folderId`, `tags`, `defaultIdentity`, and `sensitivityLabel`. When more results remain than fit in one page, the response also includes a `continuationToken` and `continuationUri`; passing that token back in the `continuationToken` query parameter retrieves the next page. The `recursive` parameter (boolean, default true) controls whether nested-folder items are included, and `rootFolderId` (uuid) narrows the listing to a specific folder instead of the whole workspace. This operation does not change any tenant or workspace state — it only reads.

## Who can call it and at what scope

Results are scoped to the single workspace named in the request — not tenant-wide. The caller must hold at least the *viewer* workspace role on that workspace. The required delegated scopes are Workspace.Read.All or Workspace.ReadWrite.All. Supported Microsoft Entra identities: user accounts are supported; service principals and managed identities are not supported for this operation.

## Limitations

AnomalyDetector item is currently in Preview. The operation is subject to the service's rate limit; a 429 response includes a `Retry-After` header stating how many seconds to wait before retrying. Results are paginated via `continuationToken`/`continuationUri` rather than returned as a single unbounded list.

Deprecated: Microsoft is retiring Fabric Anomaly Detection. It is deprecated from December 2026 and will be retired in January 2027; Microsoft gives no exact day. There is no replacement operation.
