---
plane: Fabric
spotultra_id: "760"
operation_id: Discovery_ListTables
capability: mirroring/discovery/list-tables
method: GET
path: /v1/workspaces/{workspaceId}/catalogmirroring/tables
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 760 — Discovery_ListTables

## Use this when

- I've picked a namespace scope and want to see which tables it contains.
- I'm configuring a mirrored catalog to mirror only selected tables.
- I need the exact table name and namespace path to put in a mounted table entry.
- I want to list tables at the root namespace of the source catalog.
