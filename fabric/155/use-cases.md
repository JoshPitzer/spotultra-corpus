---
plane: Fabric
spotultra_id: "155"
operation_id: Discovery_DiscoverCatalogs
capability: mirroring/discovery/discover-catalogs
method: GET
path: /v1/workspaces/{workspaceId}/azureDatabricks/catalogs
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 155 — Discovery_DiscoverCatalogs

## 1. Picking a catalog to mirror from Databricks

A workspace admin has set up a connection to an Azure Databricks workspace and wants to see which Unity Catalog catalogs are available before setting up a Mirrored Azure Databricks Catalog item. Discovering catalogs through the connection lists every catalog they can choose from.

## 2. Verifying a catalog name before configuring mirroring

An engineer was told the source data lives in a catalog named a certain way but wants to confirm the exact name and storage location before building the mirroring configuration. Discovering catalogs through the Databricks connection surfaces the precise `name` and `fullName`.

## 3. Exploring an unfamiliar Databricks workspace's structure

Someone new to a Databricks environment wants a first look at what catalogs exist there before deciding what, if anything, to bring into Fabric. Calling this operation against the configured connection returns the top-level catalog list to explore.
