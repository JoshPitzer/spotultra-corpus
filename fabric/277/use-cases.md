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

A release pipeline promotes a new version of an event schema set's files from a development workspace to production. Sending the new files to the target EventSchemaSet applies the update in place, without deleting and recreating the item.

## 2. Adding a version to a schema

A schema gains a second version. A team sends the schema with only the new version; the first version stays in the item.

## 3. Applying changes from source control

A team keeps an EventSchemaSet's schema files in a source-control repository and sends them after each change. What was added or changed arrives in the Fabric item; an event type, schema or version deleted from the repository stays there.
