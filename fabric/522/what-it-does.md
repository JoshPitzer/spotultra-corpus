---
plane: Fabric
spotultra_id: "522"
operation_id: OneLakeShortcuts_ResetShortcutCache
capability: onelake/shortcut-cache/reset
method: POST
path: /v1/workspaces/{workspaceId}/onelake/resetShortcutCache
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 522 — OneLakeShortcuts_ResetShortcutCache

## Operation

POST `/v1/workspaces/{workspaceId}/onelake/resetShortcutCache` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

A OneLake shortcut is a pointer that lets an item read data that physically lives elsewhere (another OneLake location or an external source) without copying it. When files are read through a shortcut, OneLake can cache copies of those files locally to speed up subsequent reads. This operation deletes those cached files for the workspace named in the path — it clears out the cache, not the shortcuts themselves or the data they point to. The call takes no request body; the target is the workspace as a whole, identified only by `workspaceId`.

The operation supports long-running-operation (LRO) semantics: a call may complete immediately or may be accepted and continue running in the background, in which case the caller tracks it to completion using the returned operation details.

## What it returns or changes

The immediate effect is that any files OneLake had cached while serving reads through shortcuts in this workspace are deleted; the next read through an affected shortcut re-fetches the data from its source rather than serving a cached copy. On a synchronous success the call returns `200 OK` with no body. If the reset needs more time, the call returns `202 Accepted` along with a `Location` header (the operation status URL), an `x-ms-operation-id` header (uuid to track and later retrieve the result), and a `Retry-After` header (seconds to wait before polling).

## Who can call it and at what scope

The effect is scoped to the single workspace named by `workspaceId` — it resets the shortcut cache for that workspace, not for the tenant or for an individual item. The caller needs the delegated scope `OneLake.ReadWrite.All`. Both interactive users and service principals or managed identities are supported.

## Limitations

The service enforces a rate limit, returning `429` with a `Retry-After` header when exceeded. Documented failure conditions: `ItemNotFound` (the server cannot find the requested item) and `UnknownError`. No plan or preview restrictions are stated.
