---
plane: Fabric
spotultra_id: "241"
operation_id: Items_GetDigitalTwinBuilderDefinition
capability: ontologies/digital-twin-builder/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/digitaltwinbuilders/{digitaltwinbuilderId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 241 — Items_GetDigitalTwinBuilderDefinition

## 1. Backing up an ontology before making changes

Before modifying the entity types or mappings in a Digital Twin Builder item, a modeler wants a copy of its current definition in case the change needs to be reverted. Retrieving the item's definition returns every part as base64 payloads that can be saved off.

## 2. Migrating an ontology setup to another workspace

A team wants to replicate a Digital Twin Builder item's exact ontology configuration in a different workspace. Getting the source item's definition provides the parts needed to recreate the same ontology setup elsewhere.

## 3. Auditing what entity types are defined in an ontology

A platform team investigating a data mapping issue needs to see exactly what entity types and mapping configuration are captured in a specific item's definition. Retrieving the definition surfaces each part's path and payload for inspection.
