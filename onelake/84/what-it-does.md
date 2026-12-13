---
plane: OneLake
spotultra_id: "84"
operation_id: Service_ListFileSystems
capability: onelake/storage-dfs/service-list-filesystems
method: GET
path: /
host: api.onelake.fabric.microsoft.com
is_write: false
document: what-it-does
---

# OneLake 84 — Service_ListFileSystems

## Operation

GET `/` — OneLake plane, `api.onelake.fabric.microsoft.com`.

## What it does

Lists the Fabric workspaces in OneLake through the OneLake DFS (Azure Data Lake Storage Gen2) interface, one filesystem per workspace, named by the workspace's display name. It gives names and last-modified times only, not workspace ids.

## What it returns or changes

A `200 OK` JSON response with a `fileSystems` array, one entry per workspace, holding its `name` (the workspace display name) and `lastModified`. `prefix` keeps only names that begin with it. The contract also carries the Azure Storage paging members (`maxResults` and `continuation` on the request, `x-ms-continuation` on the response). Nothing is changed.

## Who can call it and at what scope

Call it with a Microsoft Entra bearer token for the Azure Storage audience (`https://storage.azure.com/`), as a user or a service principal. The request is at account level: the path names no workspace or item, and OneLake is a single account for the whole tenant. The list observed live held workspaces the calling user can open; access follows the caller's Fabric permissions.

## Limitations

- It lists workspaces only, not their items or files; list a workspace's contents with onelake/72 (DFS) or onelake/73 (Blob).
- It returns no workspace id. The OneLake paths of onelake/72 and onelake/73 take the workspace id, so get it from onelake/83 (`WorkspaceObjectId`) or fabric/106.
- The spec names the array `filesystems` and gives each entry an `eTag`; OneLake returned the array as `fileSystems`, with no `eTag`.
- OneLake's API parity page says OneLake allows only HEAD calls at the account and workspace level. This GET was nevertheless served live on 2026-12-12 (see `evidence.md`); it is observed behaviour, not documented behaviour.
- The corpus sends the call to `api.onelake.fabric.microsoft.com`; `onelake.dfs.fabric.microsoft.com` answered the same live.
