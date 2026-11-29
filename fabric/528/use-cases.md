---
plane: Fabric
spotultra_id: "528"
operation_id: Items_CreateOntology
capability: ontologies/ontology/create
method: POST
path: /v1/workspaces/{workspaceId}/ontologies
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 528 — Items_CreateOntology

## 1. Starting a new ontology from scratch

A business analyst wants to begin modeling their organization's shared vocabulary in Fabric but has no content ready yet. Creating an ontology with just a `displayName` gives them an empty item they can build out with entity types and relationships afterward.

## 2. Provisioning an ontology with its definition already prepared

A team has already authored their entity types, properties, and relationships offline and wants to create the ontology item and its content in a single step. Supplying the full `definition` in the create request produces a fully populated ontology immediately, rather than creating an empty one and filling it in later.

## 3. Automating ontology setup across workspaces

A platform team rolls out a standard starter ontology to every new project workspace as part of an automated provisioning pipeline. A service principal calls this operation for each workspace, creating the ontology with a preset display name and description as part of the setup script.
