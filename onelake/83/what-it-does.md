---
plane: OneLake
spotultra_id: "83"
operation_id: Service_ListContainers
capability: onelake/storage-blob/service-list-containers
method: GET
path: /
host: api.onelake.fabric.microsoft.com
is_write: false
document: what-it-does
---

# OneLake 83 — Service_ListContainers

## Operation

GET `/` — OneLake plane, `api.onelake.fabric.microsoft.com`.

## What it does

Lists the Fabric workspaces in OneLake through the OneLake Blob interface, one storage container per workspace, named by the workspace's display name. Each entry's metadata gives the workspace id (`WorkspaceObjectId`) and its regional OneLake endpoint (`RegionalServiceEndpoint`).

## What it returns or changes

A `200 OK` XML response (`EnumerationResults`) whose `Containers` element holds one `Container` per workspace: its `Name` (the workspace display name), `Properties` with `Last-Modified`, and `Metadata` with `WorkspaceObjectId` (the workspace id that the OneLake paths of onelake/72, onelake/73 and onelake/85 take), `RegionalServiceEndpoint` (the regional `api.onelake` host of the workspace's region) and `WorkspacePortalUrl`. `prefix` keeps only names that begin with it; `maxresults` caps a page, and when more workspaces remain the response carries `NextMarker`, which goes back as `marker`. Nothing is changed.

## Who can call it and at what scope

Call it with a Microsoft Entra bearer token for the Azure Storage audience (`https://storage.azure.com/`), as a user or a service principal. The request is at account level: the path names no workspace or item, and OneLake is a single account for the whole tenant. The list observed live held workspaces the calling user can open; access follows the caller's Fabric permissions.

## Limitations

- It lists workspaces only, not their items or files. List a workspace's contents with onelake/73 (Blob) or onelake/72 (DFS), using the `WorkspaceObjectId` from this listing.
- OneLake's API parity page says OneLake allows only HEAD calls at the account and workspace level. This GET was nevertheless served live on 2026-12-12 (see `evidence.md`); it is observed behaviour, not documented behaviour.
- A container's `Properties` held only `Last-Modified`. The Azure Blob members such as `Etag`, lease state and public access were not returned, although the spec makes `Etag` a required property. `Metadata` was returned without `include=metadata`.
- For workspaces as Fabric objects (type, capacity, domain, description) or filtered by the caller's role, fabric/106 is the richer list; it takes a Fabric API token, not a Storage one.
- The corpus sends the call to `api.onelake.fabric.microsoft.com`; `onelake.blob.fabric.microsoft.com` answered the same live.
