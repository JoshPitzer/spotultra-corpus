---
plane: Fabric
spotultra_id: "230"
operation_id: Items_CreateDigitalTwinBuilderFlow
capability: ontologies/digital-twin-builder-flow/create
method: POST
path: /v1/workspaces/{workspaceId}/digitalTwinBuilderFlows
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 230 — Items_CreateDigitalTwinBuilderFlow

## 1. Standing up a flow shell for a new ontology mapping effort

A team has just built a Digital Twin Builder item and needs a flow to run its first mapping job, but hasn't finalized the pipeline logic yet. They create the flow by referencing the Digital Twin Builder item through `creationPayload`, giving them a named, addressable item they can configure and schedule once the mapping details are ready.

## 2. Deploying a fully prepared flow definition in one step

A team has already authored a complete flow definition (its parts and payloads) for a mapping and contextualization pipeline, perhaps exported from another environment, and wants to bring it into a new workspace in a single call. Supplying `definition` at creation time creates the item and installs its pipeline logic together.

## 3. Creating a labeled, documented flow for governance purposes

An organization requires every new Fabric item to carry a description and a sensitivity label from the moment it's created. When provisioning a new Digital Twin Builder Flow, the caller supplies `description` and `sensitivityLabelSettings` alongside `displayName` so the item is compliant as soon as it exists.
