---
plane: Fabric
spotultra_id: "277"
operation_id: Items_UpdateEventSchemaSetDefinition
capability: event-schema-sets/event-schema-set/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/eventSchemaSets/{eventSchemaSetId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 277 — Items_UpdateEventSchemaSetDefinition

## 1. Deploying an updated schema set as part of a release

A release pipeline promotes a new version of an event schema set's files from a development workspace to production. Overriding the target EventSchemaSet's definition with the new files applies the update in place, without deleting and recreating the item.

## 2. Restoring an EventSchemaSet from a backup

After an EventSchemaSet's content is accidentally corrupted, a team wants to restore it from a definition they exported earlier. Overriding the definition with the backed-up file parts returns the item's content to the known-good state.

## 3. Syncing an EventSchemaSet with source control

A team keeps the authoritative copy of an EventSchemaSet's schema files in a source-control repository and wants the Fabric item to always match the latest committed version. Overriding the definition with the files from the repository keeps the two in sync after each change.
