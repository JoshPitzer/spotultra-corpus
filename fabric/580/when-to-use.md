---
plane: Fabric
spotultra_id: "580"
operation_id: Items_ListSemanticModels
capability: semantic-models/semantic-model/list
method: GET
path: /v1/workspaces/{workspaceId}/semanticModels
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 580 — Items_ListSemanticModels

## Use this when

- You need to see every semantic model that currently exists in a specific Fabric workspace.
- You're building an inventory or catalog of semantic models per workspace and want to page through results rather than fetch one at a time.
- You want to check whether a semantic model with a particular name already exists in a workspace before creating a new one.
- You need each semantic model's `id`, `folderId`, `sensitivityLabel`, or `defaultIdentity` for a workspace so you can look up or act on individual models afterward.
- You're auditing which semantic models sit inside a particular folder of a workspace, using `rootFolderId` to scope the listing.
- Your integration already authenticates against the Fabric REST API (Microsoft Entra tokens, `Workspace.Read.All`/`Workspace.ReadWrite.All`) and you want to stay on that surface rather than switching to a different API.
