---
plane: OneLake
spotultra_id: "84"
operation_id: Service_ListFileSystems
capability: onelake/storage-dfs/service-list-filesystems
method: GET
path: /
host: api.onelake.fabric.microsoft.com
is_write: false
document: when-to-use
---

# OneLake 84 — Service_ListFileSystems

## Use this when

- I want the names of the Fabric workspaces in OneLake through an ADLS Gen2 (DFS) client.
- My tool already calls the Data Lake "list filesystems" request and I want the same call against OneLake.
- I want to check whether a workspace with a given name appears in OneLake for me.
