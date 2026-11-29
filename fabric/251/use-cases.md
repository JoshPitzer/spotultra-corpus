---
plane: Fabric
spotultra_id: "251"
operation_id: Published_List_Libraries_(beta)
capability: spark/published/list-libraries
method: GET
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/libraries?beta=true
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 251 — Published_List_Libraries_(beta)

## 1. Keeping an existing integration running on the beta contract

A team built an automation against the beta `LibrariesPreview` shape before the stable version existed, and hasn't migrated yet. Calling this operation with `beta=true` keeps that automation working with the grouped `customLibraries`/`environmentYml` response it already parses.

## 2. Reading an environment's feed library definitions

An engineer needs the raw `environmentYml` feed-library text for an environment, in the form this beta contract returns it, to inspect what conda/feed-based libraries are configured. This operation surfaces that field directly.

## 3. Evaluating the beta response shape before migrating

A developer maintaining an integration wants to compare the beta contract's grouped-by-file-type library listing against the stable release's flat array before deciding when to migrate. Calling this operation shows exactly what the beta contract currently returns.
