---
plane: OneLake
spotultra_id: "73"
operation_id: Container_ListBlobHierarchySegment
capability: onelake/storage-blob/container-list-blob-hierarchy-segment
method: GET
path: /{workspaceGUID}
host: api.onelake.fabric.microsoft.com
is_write: false
document: what-it-does
---

# OneLake 73 — Container_ListBlobHierarchySegment

## Operation

GET `/{workspaceGUID}` — OneLake plane, `api.onelake.fabric.microsoft.com`.

## What it does

Lists the files and folders of a Fabric workspace through the OneLake Blob interface, grouping entries into virtual folders by a delimiter. Use `prefix` to list below an item or folder.

## What it returns or changes

A `200 OK` XML response with the container (workspace) name, the `prefix` and `delimiter` used, and a `Blobs` element holding the matching files and the virtual folders formed by the delimiter. The contract also carries the Blob paging members (`maxresults` and `marker` on the request, `NextMarker` in the response). Nothing is changed.

## Who can call it and at what scope

Call it with a Microsoft Entra bearer token for the Azure Storage audience (`https://storage.azure.com/`), as a user or a service principal. The request is scoped to one workspace, which OneLake exposes as a storage container. Access follows the caller's Fabric permissions; OneLake has no Azure Storage owners or groups and does not accept ACL changes.

## Limitations

- `delimiter` is required; `/` lists one folder level at a time. The same request without a delimiter is the flat, recursive listing, onelake/85, which OneLake serves only when `prefix` begins with an item id.
- At the workspace root (no `prefix`) the listing returns the workspace's items as folders named by their item ids, each with the item id (`ArtifactId`) in its metadata.
- Workspaces and items are created, renamed and deleted through Fabric, not through this API; at workspace level OneLake accepts only reads.
- The OneLake documentation does not describe how OneLake pages this listing, nor which `include` options (snapshots, versions, deleted blobs and others from Azure Blob Storage) OneLake honours.
- The corpus sends the call to `api.onelake.fabric.microsoft.com`, which OneLake documents as working the same way as the `onelake.blob.fabric.microsoft.com` host used in its example.
