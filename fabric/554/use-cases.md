---
plane: Fabric
spotultra_id: "554"
operation_id: Items_UpdateOrgAppDefinition
capability: apps/org-apps/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/orgApps/{orgAppId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 554 — Items_UpdateOrgAppDefinition

## 1. Deploying a new build over an existing OrgApp

A team has released an updated version of their application and wants the existing OrgApp to reflect it, rather than creating a new item. Updating the OrgApp's definition with the new packaged content replaces what's deployed.

## 2. Syncing an OrgApp from source control

An OrgApp's definition is maintained in a source repository, and a deployment pipeline needs to push the latest version into the workspace. Updating the OrgApp's definition with the exported content keeps the live item in sync with the source.

## 3. Restoring a previously exported definition

Something went wrong with an OrgApp's content, and a team wants to restore it from a definition they exported earlier. Updating the OrgApp's definition with the saved content puts it back to that known-good state.
