---
plane: Fabric
spotultra_id: "157"
operation_id: Discovery_DiscoverTables
capability: mirroring/discovery/discover-tables
method: GET
path: /v1/workspaces/{workspaceId}/azureDatabricks/catalogs/{catalogName}/schemas/{schemaName}/tables
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 157 — Discovery_DiscoverTables

## Use this when

- You've already picked a catalog and a schema in an Azure Databricks workspace and want to see the tables inside that schema.
- You need the exact table name, storage location, or format (managed vs. external, Delta) before configuring what to mirror.
- You're finalizing which tables to bring into a Mirrored Azure Databricks Catalog item after already narrowing down to one schema.
- You want to confirm a specific table exists in a schema before referencing it in a mirroring configuration.
- You have viewer access to the Fabric workspace and are browsing a Databricks schema's tables as the last step before mirroring.
