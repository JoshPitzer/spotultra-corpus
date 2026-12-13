---
plane: OneLake
spotultra_id: "72"
operation_id: FileSystem_ListPaths
capability: onelake/storage-dfs/filesystem-list-paths
method: GET
path: /{workspaceGUID}
host: api.onelake.fabric.microsoft.com
is_write: false
document: what-it-does
---

# OneLake 72 — FileSystem_ListPaths

## Operation

GET `/{workspaceGUID}` — OneLake plane, `api.onelake.fabric.microsoft.com`.

## What it does

Lists the files and folders of a Fabric workspace through the OneLake DFS (Azure Data Lake Storage Gen2) interface. Use `directory` to start below an item or folder, and `recursive` to list one level or the whole subtree.

## What it returns or changes

A `200 OK` response whose JSON body holds a `paths` array, one record per file or folder, with its `name`, whether it is a directory (`isDirectory`), its size (`contentLength`), when it was last modified (`lastModified`) and its entity tag. The contract also carries the Azure Storage paging members (`maxResults` and `continuation` on the request, `x-ms-continuation` on the response). Nothing is changed.

## Who can call it and at what scope

Call it with a Microsoft Entra bearer token for the Azure Storage audience (`https://storage.azure.com/`), as a user or a service principal. The request is scoped to one workspace, which OneLake exposes as a storage container. Access follows the caller's Fabric permissions; OneLake has no Azure Storage owners or groups and does not accept ACL changes.

## Limitations

- `recursive` is required. A listing from the workspace root starts with the workspace's items, whose top-level folders Fabric manages.
- At the workspace root only `recursive=false` works: `recursive=true` without a `directory` answers `400` ("Either WorkspaceId or ArtifactId are missing in the request"). A recursive listing needs `directory` set to an item path, such as `{itemId}/Files`.
- Workspaces and items are created, renamed and deleted through Fabric, not through this API; at workspace level OneLake accepts only reads.
- The OneLake documentation does not describe how OneLake pages this listing or how large a page can be.
- The corpus sends the call to `api.onelake.fabric.microsoft.com`, which OneLake documents as working the same way as the `onelake.dfs.fabric.microsoft.com` host used in its example.
