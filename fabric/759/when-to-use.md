---
plane: Fabric
spotultra_id: "759"
operation_id: Discovery_ListScopes
capability: mirroring/discovery/list-scopes
method: GET
path: /v1/workspaces/{workspaceId}/catalogmirroring/scopes
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 759 — Discovery_ListScopes

## Use this when

- I'm about to create a mirrored catalog and need to see which namespaces in the source catalog I can mirror.
- I want to know whether a given namespace is selectable as a mirroring scope.
- I need the exact `fullyQualifiedScope` array to put in a mirrored catalog's scope.
- I want to browse a deep namespace tree one level at a time, or all at once with `recursive`.
