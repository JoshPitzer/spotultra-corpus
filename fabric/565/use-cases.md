---
plane: Fabric
spotultra_id: "565"
operation_id: Items_UpdateReflexDefinition
capability: reflexes/reflex/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/reflexes/{reflexId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 565 — Items_UpdateReflexDefinition

## 1. Restoring a Reflex item after a bad rule change

A recent rule change to a Reflex item caused unwanted alerts, and the team wants to roll it back to a previously saved definition. Pushing the saved definition back in through this operation restores the item's prior configuration.

## 2. Deploying a Reflex configuration from source control

A team manages its Reflex item's rules and data source connections as versioned files in source control and wants to deploy the latest version into the live item. Sending the built definition through this operation updates the item to match.

## 3. Completing a cross-workspace migration of a Reflex item

After creating a matching Reflex item in a new workspace, the team needs to populate it with the exact configuration copied from the original item. Writing the original item's definition into the new item through this operation completes the migration.
