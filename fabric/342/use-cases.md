---
plane: Fabric
spotultra_id: "342"
operation_id: Items_UpdateGraphQuerySetDefinition
capability: graph/graph-queryset/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/graphQuerySets/{graphQuerySetId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 342 — Items_UpdateGraphQuerySetDefinition

## 1. Deploying an updated set of saved queries

A team has revised several of a graph queryset's saved queries in a development environment and now needs to push that whole definition into production. They call this operation with the new definition payload so the production item's queries match what was developed.

## 2. Restoring a graph queryset from a backed-up definition

After investigating a problem, a team decides to roll a graph queryset's content back to a previously exported definition. They call this operation with the earlier definition payload to overwrite the current content.

## 3. Updating a graph queryset's definition and metadata together

Someone has a new definition that includes a `.platform` file with updated metadata alongside the query content. They call this operation with `updateMetadata` set to true so both the definition and the item's metadata are applied from the supplied payload in one step.
