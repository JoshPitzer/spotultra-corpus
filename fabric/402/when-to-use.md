---
plane: Fabric
spotultra_id: "402"
operation_id: Items_UpdateKQLDatabaseDefinition
capability: kql/kql-database/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/kqlDatabases/{kqlDatabaseId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 402 — Items_UpdateKQLDatabaseDefinition

## Use this when

- You need to add or change tables, functions and other objects in an existing KQL database.
- You're redeploying a database's tables and functions from a definition stored in source control.
- You want to push updates to a database's structure as part of a CI/CD or deployment pipeline.
- You need to bring back objects or settings from a previously saved version.
- You're migrating a database's structure from one workspace to another and applying the exported definition to the destination.
- You want to update a database's metadata, such as its display name, from a `.platform` file as part of applying a new definition.
