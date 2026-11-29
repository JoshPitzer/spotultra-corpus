---
plane: Fabric
spotultra_id: "176"
operation_id: Items_CreateCosmosDBDatabase
capability: databases/cosmos-db-database/create
method: POST
path: /v1/workspaces/{workspaceId}/cosmosDbDatabases
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 176 — Items_CreateCosmosDBDatabase

## 1. Standing up a new Cosmos DB database for a project

A team is starting a new data project in a Fabric workspace and needs a Cosmos DB database to store the project's data. Creating the database with a display name and description gives the team a ready item to build against.

## 2. Creating a database from a predefined structure

An engineer has a Cosmos DB database structure — containers, indexing policy, partition key — already worked out and wants the new database to start with that structure rather than being configured afterward. Supplying the definition at creation time provisions the database with that structure in place.

## 3. Creating a labeled database for sensitive data

An organization requires new data stores holding sensitive information to carry a sensitivity label from the start. Creating the Cosmos DB database with sensitivity label settings applies the required label as part of provisioning, rather than as a separate step afterward.
