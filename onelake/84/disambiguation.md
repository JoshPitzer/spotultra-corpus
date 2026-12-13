---
plane: OneLake
spotultra_id: "84"
operation_id: Service_ListFileSystems
capability: onelake/storage-dfs/service-list-filesystems
method: GET
path: /
host: api.onelake.fabric.microsoft.com
is_write: false
document: disambiguation
---

# OneLake 84 — Service_ListFileSystems

## Commonly confused with

### OneLake 83 — Service_ListContainers

The same workspace list through the Blob interface, as XML, with each workspace's id (`WorkspaceObjectId`) and regional endpoint in its metadata.

Choose OneLake 83 when: you need the workspace ids or regional endpoints, or your client speaks the Blob API.
Choose this operation when: your client speaks the DFS API and needs only the names.

### Fabric 106 — Workspaces_ListWorkspaces

Lists the workspaces the caller can access through the Fabric REST API, with id, display name, type, capacity and domain. It takes a Fabric API token.

Choose Fabric 106 when: you want workspaces as Fabric objects with their ids, or you are not already working through OneLake storage.

### OneLake 72 — FileSystem_ListPaths

Lists inside one workspace (its items, folders and files) through the DFS interface, not the workspaces themselves.

Choose OneLake 72 when: you already have the workspace id and want its contents.

### OneLake 48 — FileSystem_GetProperties

Checks one workspace you already know, as a filesystem; it lists nothing.

Choose OneLake 48 when: you only need a single workspace's filesystem properties.
