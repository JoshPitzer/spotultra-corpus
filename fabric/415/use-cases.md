---
plane: Fabric
spotultra_id: "415"
operation_id: Items_GetLakehouseDefinition
capability: lakehouse/lakehouse/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 415 — Items_GetLakehouseDefinition

## 1. Exporting a lakehouse's configuration before cloning it

An engineer wants to set up a new lakehouse in another workspace with the same shortcuts and data access roles as an existing one. Retrieving the source lakehouse's definition returns the exact part files needed to seed the new lakehouse with the same configuration.

## 2. Reviewing a lakehouse's data access roles

A security-conscious team lead wants to see exactly which data access roles and permission rules are configured on a lakehouse. Retrieving the lakehouse's definition returns the `data-access-roles.json` part, showing the roles and rules in full detail.

## 3. Taking a configuration snapshot before a risky change

Before modifying a lakehouse's shortcuts, an administrator wants a record of its current configuration in case the change needs to be undone. Retrieving the lakehouse's definition captures its full current state — shortcuts, metadata, and access roles — as a snapshot.
