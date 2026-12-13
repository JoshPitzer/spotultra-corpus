---
plane: OneLake
spotultra_id: "84"
operation_id: Service_ListFileSystems
capability: onelake/storage-dfs/service-list-filesystems
method: GET
path: /
host: api.onelake.fabric.microsoft.com
is_write: false
document: use-cases
---

# OneLake 84 — Service_ListFileSystems

## 1. Show workspaces in an ADLS Gen2 client

A storage tool built on the DFS API lists the user's workspaces with onelake/84 and shows their names as filesystems. To open one, it needs the workspace id, which it takes from onelake/83 or fabric/106 before listing the workspace with onelake/72.

## 2. Check that a workspace appears in OneLake

Before a migration script writes to OneLake, it calls onelake/84 with `prefix` set to the start of the target workspace's name and stops if no entry matches.
