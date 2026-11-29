---
plane: Fabric
spotultra_id: "248"
operation_id: Items_GetEnvironmentDefinition
capability: spark/environment/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 248 — Items_GetEnvironmentDefinition

## 1. Backing up an environment's configuration before making changes

Before modifying an environment's Spark libraries, an engineer wants a copy of its current definition in case the change needs to be reverted. Retrieving the environment's definition returns every part (libraries, settings, `.platform` metadata) as base64 payloads that can be saved off.

## 2. Migrating an environment's setup to another workspace

A team wants to replicate an environment's exact library and Spark settings configuration in a different workspace. Getting the source environment's definition provides the parts needed to recreate the same setup elsewhere.

## 3. Auditing what libraries are packaged in an environment

A platform team investigating a dependency issue needs to see exactly which custom libraries and their versions are bundled into a specific environment's definition. Retrieving the definition surfaces each library file's path and payload for inspection.
