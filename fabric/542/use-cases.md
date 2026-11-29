---
plane: Fabric
spotultra_id: "542"
operation_id: Items_CreateOrgAppAudience
capability: apps/org-app-audiences/create
method: POST
path: /v1/workspaces/{workspaceId}/orgAppAudiences
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 542 — Items_CreateOrgAppAudience

## 1. Standing up a new audience for an org app

A workspace contributor has created an Org App and is ready to define its audience. They create an OrgAppAudience with a display name and a definition that identifies the parent app and the audience's element references.

## 2. Creating an audience pre-loaded with its definition

Someone has prepared an audience definition for an existing Org App and wants the new audience in a specific workspace folder. They send the definition and the destination `folderId` in the create request.

## 3. Creating an audience that must carry a sensitivity label immediately

A workspace contributor working under a labeling policy supplies `sensitivityLabelSettings` with the audience definition to apply a label as part of provisioning.
