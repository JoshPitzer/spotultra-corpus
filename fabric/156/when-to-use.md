---
plane: Fabric
spotultra_id: "156"
operation_id: Discovery_DiscoverSchemas
capability: mirroring/discovery/discover-schemas
method: GET
path: /v1/workspaces/{workspaceId}/azureDatabricks/catalogs/{catalogName}/schemas
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 156 — Discovery_DiscoverSchemas

## Use this when

- You've already picked a catalog in an Azure Databricks workspace and want to see what schemas exist inside it.
- You're narrowing down what to mirror and need the exact schema names within a specific catalog before choosing tables.
- You want to confirm a particular schema exists under a given catalog before configuring mirroring against it.
- You're exploring an unfamiliar catalog's structure one level at a time, after already discovering the catalog itself.
- You have viewer access to the Fabric workspace and are browsing a Databricks catalog's schemas before deciding what to bring into Fabric.
