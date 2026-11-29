---
plane: Fabric
spotultra_id: "427"
operation_id: Items_UpdateLakehouseDefinition
capability: lakehouse/lakehouse/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 427 — Items_UpdateLakehouseDefinition

## 1. Restoring a lakehouse from a saved definition

An unwanted change was made to a lakehouse's shortcuts, and the team has an earlier exported definition of how it should look. Applying that saved definition overwrites the lakehouse's current configuration and restores it to the known-good state.

## 2. Rolling out a standard shortcut configuration to a lakehouse

An engineer has a definition that sets up a consistent set of OneLake shortcuts and wants to apply it to a lakehouse as part of an automated deployment. Applying the definition replaces whatever shortcuts existed before with the new standardized set.

## 3. Replacing a lakehouse's data access roles in one step

A security team has revised the access rules that should govern a lakehouse and wants them applied as a complete replacement rather than edited piecemeal. Applying a definition containing the new `data-access-roles.json` content overwrites the lakehouse's access roles in a single operation.
