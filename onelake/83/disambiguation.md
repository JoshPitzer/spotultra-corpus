---
plane: OneLake
spotultra_id: "83"
operation_id: Service_ListContainers
capability: onelake/storage-blob/service-list-containers
method: GET
path: /
host: api.onelake.fabric.microsoft.com
is_write: false
document: disambiguation
---

# OneLake 83 — Service_ListContainers

## Commonly confused with

### OneLake 84 — Service_ListFileSystems

The same workspace list through the DFS (ADLS Gen2) interface: a JSON `fileSystems` array with each workspace's name and last-modified time, and no workspace id or regional endpoint.

Choose OneLake 84 when: your client speaks the DFS API and needs only the workspace names.
Choose this operation when: you need each workspace's id or regional endpoint, or your client speaks the Blob API.

### Fabric 106 — Workspaces_ListWorkspaces

Lists the workspaces the caller can access through the Fabric REST API, with id, display name, type, capacity and domain, and can filter by the caller's workspace role. It takes a Fabric API token.

Choose Fabric 106 when: you want workspaces as Fabric objects, or you are not already working through OneLake storage.
Choose this operation when: you are working through OneLake with a Storage-audience token and need the workspace ids for OneLake paths.

### OneLake 73 — Container_ListBlobHierarchySegment

Lists inside one workspace (its items and folders), not the workspaces themselves.

Choose OneLake 73 when: you already have the workspace id and want its contents.

### OneLake 9 — OneLakeStorage_HeadContainerProperties

Checks one workspace you already know, as a container; it lists nothing.

Choose OneLake 9 when: you only need to confirm that a single workspace exists.
