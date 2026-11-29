---
plane: Fabric
spotultra_id: "404"
operation_id: Items_CreateKQLQueryset
capability: kql/kql-queryset/create
method: POST
path: /v1/workspaces/{workspaceId}/kqlQuerysets
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 404 — Items_CreateKQLQueryset

## 1. Starting a new set of saved queries

An analyst wants a dedicated place to save the KQL queries they'll write while exploring an Eventhouse or KQL database. Creating a KQL queryset with just a display name gives them an empty item to start filling in, either through the create call itself or afterward in the Fabric portal.

## 2. Provisioning a queryset with its content already in place

A team migrating existing saved Kusto queries into Fabric wants the new KQL queryset to already contain its query tabs and data source configuration rather than starting empty. Supplying the full definition at creation time produces a ready-to-use KQL queryset in one call.

## 3. Organizing a new queryset into a specific folder

Someone setting up a workspace with a folder structure wants a new KQL queryset to land directly in the right folder instead of the workspace root. Supplying the target folder's id when creating the KQL queryset places it there immediately.
