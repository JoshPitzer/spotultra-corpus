---
plane: Fabric
spotultra_id: "284"
operation_id: Items_UpdateEventhouseDefinition
capability: eventhouse/eventhouse/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/eventhouses/{eventhouseId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 284 — Items_UpdateEventhouseDefinition

## 1. Deploying an eventhouse with its databases

A team restores an eventhouse and its databases from exported definitions. This operation accepts the eventhouse's definition but restores no database, so they send each database's definition with fabric/402.

## 2. Keeping a deployment pipeline uniform

A pipeline sends the definition of every item in a repository. The eventhouse's definition is accepted and leaves its databases and their rows as they are.

## 3. Refreshing metadata from a `.platform` file

A pipeline sends the definition with a `.platform` file and `updateMetadata` set to true, which renames the eventhouse to the name in that file.
