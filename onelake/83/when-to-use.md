---
plane: OneLake
spotultra_id: "83"
operation_id: Service_ListContainers
capability: onelake/storage-blob/service-list-containers
method: GET
path: /
host: api.onelake.fabric.microsoft.com
is_write: false
document: when-to-use
---

# OneLake 83 — Service_ListContainers

## Use this when

- I want the list of Fabric workspaces in OneLake through a Blob Storage client.
- I know a workspace by its display name and need its id (`WorkspaceObjectId`) before listing its files with onelake/73 or onelake/72.
- I need the regional OneLake endpoint of a workspace, for example to keep data traffic in its region.
- My tool already calls Azure Blob "list containers" and I want the same call against OneLake.
