---
plane: Fabric
spotultra_id: "236"
operation_id: Items_ListDigitalTwinBuilders
capability: ontologies/digital-twin-builder/list
method: GET
path: /v1/workspaces/{workspaceId}/digitaltwinbuilders
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 236 — Items_ListDigitalTwinBuilders

## Use this when

- You want to see which Digital Twin Builder ontology items already exist in a workspace before creating a new one.
- You need to find the ID of a particular Digital Twin Builder item by its display name.
- You're auditing a workspace's contents and want to confirm whether any Digital Twin Builder items are present.
- You want to list only the Digital Twin Builder items in a specific folder, using the `rootFolderId` filter, rather than the whole workspace.
- You're building a workspace inventory or catalog and need to page through every Digital Twin Builder item using `continuationToken`.
- You want to check how many Digital Twin Builder items a workspace contains as part of capacity or governance review.
