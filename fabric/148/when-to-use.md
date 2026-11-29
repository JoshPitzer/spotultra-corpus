---
plane: Fabric
spotultra_id: "148"
operation_id: Items_CreateAppBackend
capability: apps/app-backends/create
method: POST
path: /v1/workspaces/{workspaceId}/appBackends
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 148 — Items_CreateAppBackend

## Use this when

- A brand-new AppBackend item needs to be added to a workspace.
- An AppBackend needs to be created with a specific display name and description set up front.
- A newly created AppBackend needs to be placed into a particular folder within the workspace rather than the workspace root.
- A new AppBackend needs a sensitivity label applied at the moment it's created.
- Provisioning a new AppBackend needs to be kicked off and tracked to completion for a workspace on a supported Fabric capacity.
