---
plane: Fabric
spotultra_id: "276"
operation_id: Items_GetEventSchemaSetDefinition
capability: event-schema-sets/event-schema-set/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/eventSchemaSets/{eventSchemaSetId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 276 — Items_GetEventSchemaSetDefinition

## 1. Backing up an EventSchemaSet's content before making changes

Before modifying an EventSchemaSet's schema files, a developer wants a copy of its current definition saved as a backup in case something goes wrong. Getting the item's definition returns the full set of files as they currently stand.

## 2. Exporting an EventSchemaSet's definition for reuse elsewhere

A team wants to copy an EventSchemaSet's underlying schema files to recreate an equivalent item in a different workspace. Getting the definition retrieves the file parts needed to create the new item with the same content.

## 3. Reviewing an EventSchemaSet's schema files during a CI check

An automated pipeline validates that an EventSchemaSet's definition still matches what's expected before deploying downstream changes. Getting the definition supplies the current file contents for the pipeline to compare against the expected version.
