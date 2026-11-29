---
plane: Fabric
spotultra_id: "409"
operation_id: Items_UpdateKQLQuerysetDefinition
capability: kql/kql-queryset/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/kqlQuerysets/{kqlQuerysetId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 409 — Items_UpdateKQLQuerysetDefinition

## Use this when

- You want to replace all the saved queries and query tabs inside an existing KQL queryset with new content.
- You're restoring a KQL queryset's content from a backup or from a source-controlled copy.
- You're syncing a workspace's KQL queryset with content tracked through Git integration, and need to push the tracked version into the live item.
- You need to swap out the data sources a KQL queryset's tabs point to, along with the queries themselves.
- You want a `.platform` metadata file included in the new definition to also update the item's display name or description as part of the same call.
- You're programmatically deploying a known-good queryset definition into an existing item as part of a promotion or release process.
