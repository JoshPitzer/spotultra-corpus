---
plane: PowerBI
spotultra_id: "133"
operation_id: Groups_CreateGroup
capability: workspaces-folders/workspaces/create
method: POST
path: /v1.0/myorg/groups
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 133 — Groups_CreateGroup

## Commonly confused with

### Fabric 107 — Workspaces_CreateWorkspace

The same create operation, but issued on the Fabric plane (`api.fabric.microsoft.com`) rather than the Power BI plane (`api.powerbi.com`); the Fabric version names the created container a "workspace" in its request and response bodies, taking a `displayName` field, and lets the caller assign a `capacityId` and `domainId` directly at creation time, which this operation does not support.

Choose Fabric 107 when: the caller is working against the Fabric REST API surface (`api.fabric.microsoft.com`) and wants to assign a capacity or domain to the workspace at the moment of creation.
Choose this operation when: the caller or integration is already working against the Power BI REST API surface (`api.powerbi.com`) and needs to create a workspace/group there.
