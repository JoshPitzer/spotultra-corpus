---
plane: Fabric
spotultra_id: "156"
operation_id: Discovery_DiscoverSchemas
capability: mirroring/discovery/discover-schemas
method: GET
path: /v1/workspaces/{workspaceId}/azureDatabricks/catalogs/{catalogName}/schemas
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 156 — Discovery_DiscoverSchemas

## 1. Narrowing down which schema to mirror

After finding the right catalog in a Databricks workspace, someone wants to see which schemas it contains before deciding which one to mirror into Fabric. Discovering schemas for that catalog name returns the list to choose from.

## 2. Confirming a schema exists before configuring mirroring

An engineer was told data lives in a particular schema within a known catalog and wants to confirm the exact schema name before building a mirroring configuration. Discovering schemas for that catalog surfaces the precise `name` and `fullName`.

## 3. Exploring a catalog's structure one level at a time

Someone new to a Databricks catalog wants to understand its schema layout before deciding what to bring into Fabric. Calling this operation against the chosen catalog returns its schemas to explore.
