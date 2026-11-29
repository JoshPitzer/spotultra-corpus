---
plane: Fabric
spotultra_id: "306"
operation_id: Folders_GetFolder
capability: workspaces-folders/folders/get
method: GET
path: /v1/workspaces/{workspaceId}/folders/{folderId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 306 — Folders_GetFolder

## Use this when

- You already know a folder's ID and want its current properties.
- You want to confirm a specific folder's display name before referencing it elsewhere.
- You need to check which parent folder a specific folder currently sits under.
- You want to verify a folder still exists in a workspace before acting on it.
- You need a single folder's up-to-date details after some other change, without pulling the whole folder list.
