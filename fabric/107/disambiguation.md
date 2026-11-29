---
plane: Fabric
spotultra_id: "107"
operation_id: Workspaces_CreateWorkspace
capability: workspaces-folders/workspaces/create
method: POST
path: /v1/workspaces
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 107 — Workspaces_CreateWorkspace

## Commonly confused with

### PowerBI 133 — Groups_CreateGroup

The same create operation, but issued on the Power BI plane (`api.powerbi.com`) rather than the Fabric plane (`api.fabric.microsoft.com`); the Power BI version names the created container a "group" in its request and response bodies, taking a `name` field rather than `displayName`, and offers only a preview `workspaceV2` toggle rather than direct `capacityId`/`domainId` assignment at creation.

Choose PowerBI 133 when: the caller or integration is already working against the Power BI REST API surface (`api.powerbi.com`) and needs to create a workspace/group there.
Choose this operation when: the caller is working against the Fabric REST API surface (`api.fabric.microsoft.com`) and wants to assign a capacity or domain to the workspace at the moment of creation.
