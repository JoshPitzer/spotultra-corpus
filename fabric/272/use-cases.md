---
plane: Fabric
spotultra_id: "272"
operation_id: Items_CreateEventSchemaSet
capability: event-schema-sets/event-schema-set/create
method: POST
path: /v1/workspaces/{workspaceId}/eventSchemaSets
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 272 — Items_CreateEventSchemaSet

## 1. Provisioning a new EventSchemaSet for a project

A developer starting a new event-driven project needs a fresh EventSchemaSet in the team's workspace to hold the event schemas the project will use. Creating the item with a display name and description sets it up so files can be added to it afterward.

## 2. Deploying an EventSchemaSet with its content already in place

A deployment pipeline promoting a solution to a new workspace wants the target EventSchemaSet to already contain the correct schema files rather than being created empty and populated in a second step. Supplying the public definition as part of the create request produces the item fully populated in one call.

## 3. Applying a sensitivity label at creation time

An organization requires that new EventSchemaSets carry a specific sensitivity label from the moment they're created, rather than being labeled afterward. Including sensitivity label settings in the create request applies the label as the item is provisioned.
