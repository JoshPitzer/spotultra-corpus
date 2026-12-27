---
plane: Fabric
spotultra_id: "495"
operation_id: Items_UpdateMountedDataFactoryDefinition
capability: data-factory/mounted-data-factory/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/mountedDataFactories/{mountedDataFactoryId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 495 — Items_UpdateMountedDataFactoryDefinition

## 1. Refreshing metadata from a `.platform` file

A release pipeline sends the item's stored definition with a changed `.platform` file and `updateMetadata` set to true, so the item's metadata follows the file.

## 2. Sending an unchanged definition

A pipeline sends the definition of every item in a repository on each run. For a mounted data factory the same `dataFactoryResourceId` is accepted and the item stays as it is.

## 3. Mounting another factory

A mount points at the wrong Azure Data Factory. This operation refused another resource ID in tests, so the team creates a new item with fabric/490 and removes the old one with fabric/491.
