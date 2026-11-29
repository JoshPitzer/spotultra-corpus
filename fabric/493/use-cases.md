---
plane: Fabric
spotultra_id: "493"
operation_id: Items_UpdateMountedDataFactory
capability: data-factory/mounted-data-factory/update
method: PATCH
path: /v1/workspaces/{workspaceId}/mountedDataFactories/{mountedDataFactoryId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 493 — Items_UpdateMountedDataFactory

## 1. Renaming a mounted data factory

A team decides their mounted data factory's original name is confusing and wants it renamed to match a new naming convention. They call this operation with the item's ID and a new `displayName`.

## 2. Adding a description for clarity

A newly mounted data factory has no description, and colleagues keep asking what it's for. The owner calls this operation with the item's ID and a `description` explaining its purpose, so anyone browsing the workspace understands it at a glance.

## 3. Updating both name and description after a reorganization

Following a reorganization of Azure Data Factory resources, a mounted data factory's Fabric item needs both a new name and an updated description to reflect the change. The caller calls this operation once, supplying both `displayName` and `description` in the same request.
