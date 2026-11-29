---
plane: Fabric
spotultra_id: "532"
operation_id: Items_GetOntologyDefinition
capability: ontologies/ontology/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/ontologies/{ontologyId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 532 — Items_GetOntologyDefinition

## 1. Exporting an ontology's definition for backup or migration

A team wants to keep a backup of an ontology's full content — its entity types, properties, and relationships — before making risky changes. Retrieving the ontology's definition returns its complete definition parts, which can be stored or later used to recreate the ontology elsewhere.

## 2. Reviewing an ontology's entity types and relationships

A data steward wants to review exactly what entity types and relationships an ontology defines, beyond its name and description. Fetching the ontology's definition returns the full structured content for inspection.

## 3. Reading the current definition before overwriting it

A developer is about to replace an ontology's definition with an updated version and wants to first capture the existing definition, either to diff against the new one or to have a rollback copy. Retrieving the current definition provides exactly that starting point before the overwrite is made.
