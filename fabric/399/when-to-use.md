---
plane: Fabric
spotultra_id: "399"
operation_id: TableShortcuts_CreateShortcut
capability: kql/table-shortcuts/create
method: POST
path: /v1/workspaces/{workspaceId}/kqlDatabases/{kqlDatabaseId}/shortcuts
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 399 — TableShortcuts_CreateShortcut

## Use this when

- You want to give a KQL database access to table data that lives in a Lakehouse, another KQL database, or a Warehouse, without duplicating the data.
- You need to connect a KQL database to an external data source such as Amazon S3, ADLS Gen2, Google Cloud Storage, an S3-compatible endpoint, or Azure Blob Storage.
- You want to enable or disable query acceleration on a newly configured table shortcut at creation time.
- You're setting up a KQL database to unify multiple external and internal data sources into a single set of queryable tables.
- You need to programmatically provision a new shortcut as part of an automated data-onboarding workflow, tracking completion through a long-running operation if creation doesn't finish immediately.
