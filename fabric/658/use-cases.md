---
plane: Fabric
spotultra_id: "658"
operation_id: Items_CreateWarehouse
capability: warehouse/warehouse/create
method: POST
path: /v1/workspaces/{workspaceId}/warehouses
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 658 — Items_CreateWarehouse

## 1. Provisioning a new warehouse for a project

A data team is starting a new analytics project and needs a dedicated SQL warehouse to land and query data. Creating a warehouse in the project's workspace gives them a fresh, empty warehouse with a chosen display name and description to build on.

## 2. Standing up warehouses as part of automated environment setup

A platform team automates the creation of new Fabric workspaces for each business unit and needs each workspace pre-populated with a standard warehouse. Creating the warehouse programmatically as part of that automation ensures every new environment has a warehouse ready to use without manual setup in the portal.

## 3. Creating a warehouse with case-insensitive collation for a specific integration

A team is integrating a warehouse with an existing tool that expects case-insensitive text comparisons. Creating the warehouse with the case-insensitive collation option ensures the warehouse behaves the way the downstream tool requires from the moment it exists.
