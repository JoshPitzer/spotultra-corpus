---
plane: Fabric
spotultra_id: "408"
operation_id: Items_GetKQLQuerysetDefinition
capability: kql/kql-queryset/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/kqlQuerysets/{kqlQuerysetId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 408 — Items_GetKQLQuerysetDefinition

## Use this when

- You need the actual saved queries and query tabs stored inside a KQL queryset, not just its display name and description.
- You're exporting a KQL queryset's content so it can be reviewed, backed up, or moved elsewhere.
- You want to inspect the data sources a KQL queryset's tabs are configured to query against.
- You're preparing to update a KQL queryset's definition and need to see its current content first.
- You're comparing a KQL queryset's saved content against a source-controlled copy, such as one tracked through Git integration.
- You need a KQL queryset's `.platform` metadata alongside its query content.
