---
plane: Fabric
spotultra_id: "237"
operation_id: Items_CreateDigitalTwinBuilder
capability: ontologies/digital-twin-builder/create
method: POST
path: /v1/workspaces/{workspaceId}/digitaltwinbuilders
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 237 — Items_CreateDigitalTwinBuilder

## 1. Starting a new digital twin ontology project

An operations team is beginning a new project to model a facility's assets and processes as a digital twin. Creating a Digital Twin Builder item with just a display name gives them an empty ontology to build out through the Fabric experience.

## 2. Provisioning an item pre-loaded with an existing ontology

An engineering team has already authored an ontology definition (its parts) outside the target workspace and wants the new item to start with that content already in place. Supplying the `definition` in the create request produces an item that is populated from the moment it's created, rather than requiring a separate step to load the ontology afterward.

## 3. Automating workspace setup as part of a deployment pipeline

A platform team standardizes new project workspaces by scripting the creation of required items. Including a call to create the Digital Twin Builder item, with a sensitivity label applied at creation, ensures every new workspace gets its ontology item set up consistently without manual steps.
