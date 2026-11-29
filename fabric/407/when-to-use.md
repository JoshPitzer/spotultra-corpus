---
plane: Fabric
spotultra_id: "407"
operation_id: Items_UpdateKQLQueryset
capability: kql/kql-queryset/update
method: PATCH
path: /v1/workspaces/{workspaceId}/kqlQuerysets/{kqlQuerysetId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 407 — Items_UpdateKQLQueryset

## Use this when

- You want to rename a KQL queryset to something more descriptive.
- You need to update the description on a KQL queryset so its purpose is clearer to teammates.
- You're standardizing naming conventions across a workspace's KQL querysets and need to rename existing ones.
- You want to correct a typo in a KQL queryset's display name or description.
- You're relabeling a KQL queryset after the analysis it supports has changed scope, without touching its saved queries.
