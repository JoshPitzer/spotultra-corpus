---
plane: OneLake
spotultra_id: "85"
operation_id: Container_ListBlobs
capability: onelake/storage-blob/container-list-blobs
method: GET
path: /{workspaceGUID}
host: api.onelake.fabric.microsoft.com
is_write: false
document: what-it-does
---

# OneLake 85 — Container_ListBlobs

## Operation

GET `/{workspaceGUID}` — OneLake plane, `api.onelake.fabric.microsoft.com`.

## What it does

Lists every file and folder below a prefix inside one Fabric item, flat and recursive, through the OneLake Blob interface. `prefix` is required and must begin with the item's id and a slash (`{itemId}/`); without it OneLake rejects the call.

## What it returns or changes

A `200 OK` XML response (`EnumerationResults`) with the container (workspace) name, the `prefix` used, and a `Blobs` element holding one `Blob` per file or folder below the prefix, at every depth. Each `Name` is the full path from the item id (`{itemId}/Files/…`); its `Properties` include `Creation-Time`, `Last-Modified`, `Etag`, `Content-Length`, `Content-Type`, `BlobType` and the access tier, and folders appear as entries of their own. `maxresults` caps a page; when more entries remain the response carries `NextMarker`, which goes back as `marker`. Nothing is changed.

## Who can call it and at what scope

Call it with a Microsoft Entra bearer token for the Azure Storage audience (`https://storage.azure.com/`), as a user or a service principal. The request is scoped to one workspace, which OneLake exposes as a storage container, and `prefix` narrows it to one item. Access follows the caller's Fabric permissions; OneLake has no Azure Storage owners or groups and does not accept ACL changes.

## Limitations

- `prefix` is required and must start with an item id followed by `/`, optionally followed by a path in that item (`{itemId}/Files/landing/`). Without such a prefix, at the workspace root, OneLake answers `400` with "Either WorkspaceId or ArtifactId are missing in the request".
- To list a workspace's items, use onelake/73 with `delimiter=/` at the workspace root, or onelake/72 with `recursive=false`.
- The listing is recursive: below an item's root it returns every file in the item. Use `maxresults` and `marker` to page, or onelake/73 to list one folder level at a time.
- Only a prefix that starts with the item's id was tested; a prefix that names the item by name and type (`MyLakehouse.Lakehouse/`) was not.
- The OneLake documentation does not describe this flat listing, nor which `include` options or whether `startFrom` OneLake honours.
- The corpus sends the call to `api.onelake.fabric.microsoft.com`; `onelake.blob.fabric.microsoft.com` answered the same live.
