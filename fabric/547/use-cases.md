---
plane: Fabric
spotultra_id: "547"
operation_id: Items_UpdateOrgAppAudienceDefinition
capability: apps/org-app-audiences/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/orgAppAudiences/{orgAppAudienceId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 547 — Items_UpdateOrgAppAudienceDefinition

## 1. Deploying a definition change from a CI/CD pipeline

A team manages an OrgAppAudience's definition in source control and wants a pipeline run to push the latest committed version live. Updating the definition overwrites the item's content with what's checked in.

## 2. Restoring a definition from backup

An OrgAppAudience's definition was changed in a way that needs to be undone, and a known-good copy was saved earlier. Updating the definition with that backup returns the item to its previous state.

## 3. Refreshing an audience's metadata alongside its definition

Someone is pushing a new definition that includes an updated `.platform` file and wants the item's metadata to pick up those changes too. Updating the definition with `updateMetadata` set to true applies both the content and the metadata in one call.
