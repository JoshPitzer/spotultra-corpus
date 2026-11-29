---
plane: Fabric
spotultra_id: "533"
operation_id: Items_UpdateOntologyDefinition
capability: ontologies/ontology/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/ontologies/{ontologyId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 533 — Items_UpdateOntologyDefinition

## 1. Deploying a revised ontology definition from source control

A team maintains an ontology's entity types and relationships as version-controlled definition files and wants to push a new revision into the live Fabric item. Calling this operation with the updated `definition` overwrites the ontology's content with the new version in one step.

## 2. Restoring an ontology's definition from a backup

An ontology's definition was changed incorrectly and a team wants to roll it back to a previously captured version. Supplying that earlier definition as the request body replaces the current, incorrect content with the known-good one.

## 3. Propagating a shared ontology template to multiple ontologies

An organization maintains a common baseline of entity types across several ontologies and periodically needs to push an updated shared definition to each of them. An automated pipeline calls this operation once per ontology to bring each one's definition in line with the current template.
