---
plane: Fabric
spotultra_id: "549"
operation_id: Items_CreateOrgApp
capability: apps/org-apps/create
method: POST
path: /v1/workspaces/{workspaceId}/orgApps
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 549 — Items_CreateOrgApp

## 1. Standing up a new OrgApp

A team is rolling out a new application and needs a place in the workspace to hold it. Creating an OrgApp with a display name and description gives them a new item to build on.

## 2. Creating an OrgApp with its definition already loaded

A team has an OrgApp's packaged definition ready to go and doesn't want to create an empty item and then upload content in a second step. Supplying the `definition` in the create request loads its content in one call. They then create an audience with fabric/542, without which the app opens empty.

## 3. Placing a new OrgApp in a specific folder with a sensitivity label

A workspace uses folders to organize its content by team, and new items must carry a required sensitivity label from the start. Creating the OrgApp with `folderId` set to the right folder and `sensitivityLabelSettings` applied ensures both requirements are met at creation time.
