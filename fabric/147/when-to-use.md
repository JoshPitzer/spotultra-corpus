---
plane: Fabric
spotultra_id: "147"
operation_id: Items_ListAppBackends
capability: apps/app-backends/list
method: GET
path: /v1/workspaces/{workspaceId}/appBackends
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 147 — Items_ListAppBackends

## Use this when

- All AppBackend items in a workspace need to be seen at once.
- An AppBackend's ID needs to be found by browsing the full list rather than already being known.
- An inventory or audit of a workspace's AppBackend items is being compiled.
- It needs to be confirmed whether a workspace has any AppBackend items at all, or how many exist.
- Only the AppBackends directly inside one folder — not the whole workspace — need to be seen, using the folder-scoped listing option.
- A large workspace's AppBackend list needs to be paged through completely using continuation tokens.
