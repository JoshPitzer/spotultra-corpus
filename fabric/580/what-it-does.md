---
plane: Fabric
spotultra_id: "580"
operation_id: Items_ListSemanticModels
capability: semantic-models/semantic-model/list
method: GET
path: /v1/workspaces/{workspaceId}/semanticModels
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 580 — Items_ListSemanticModels

## Operation

GET `/v1/workspaces/{workspaceId}/semanticModels` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Returns every semantic model item that exists in a specified Fabric workspace, using Fabric's modern workspace-item REST API. A semantic model in this context is the Fabric item type that represents a Power BI semantic model hosted inside a Fabric workspace.

By default the call recurses into the workspace's folder structure so semantic models nested in subfolders are included; the caller can narrow this to a single folder with the `rootFolderId` parameter, or turn off recursion entirely with `recursive=false`. Because a workspace can contain many semantic models, the response is paginated: a `continuationToken` is returned when more results remain, and the caller supplies it on the next call to page forward.

This is a workspace-scoped inventory read — it enumerates items that live in one specific workspace identified by `workspaceId`, not semantic models across the whole tenant.

## What it returns or changes

Returns a `SemanticModels` object containing a `value` array of `SemanticModel` items, each with `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `sensitivityLabel`, `tags`, and `defaultIdentity`. When more results are available, `continuationToken` and `continuationUri` are also present; a client keeps calling with the token until both are absent. No tenant state is changed — this is a read-only listing.

## Who can call it and at what scope

Results are scoped to the single workspace named in the path, not tenant-wide. The caller must hold at least the *viewer* workspace role on that workspace. The required delegated scope is `Workspace.Read.All` or `Workspace.ReadWrite.All`. Supported identities are Microsoft Entra users, service principals, and managed identities.

## Limitations

The service enforces a rate limit; a 429 response includes a `Retry-After` header indicating how long to wait before retrying. Beyond pagination and rate limiting, no other limitations are stated.
