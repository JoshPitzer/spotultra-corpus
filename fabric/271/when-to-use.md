---
plane: Fabric
spotultra_id: "271"
operation_id: Items_ListEventSchemaSets
capability: event-schema-sets/event-schema-set/list
method: GET
path: /v1/workspaces/{workspaceId}/eventSchemaSets
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 271 — Items_ListEventSchemaSets

## Use this when

- You want to see every EventSchemaSet that exists in a workspace.
- You need to find the ID of an EventSchemaSet by browsing the workspace's items rather than already knowing its ID.
- You're building an inventory or catalog of the event schema sets available in a workspace, including which folder each one lives in.
- You want to check whether a particular EventSchemaSet was created successfully by seeing it appear in the workspace listing.
- You need to scope a listing to a specific folder within the workspace, with or without its nested subfolders.
- You're paging through a large workspace's EventSchemaSets to process them in batches.
