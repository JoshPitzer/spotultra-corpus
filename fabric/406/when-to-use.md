---
plane: Fabric
spotultra_id: "406"
operation_id: Items_GetKQLQueryset
capability: kql/kql-queryset/get
method: GET
path: /v1/workspaces/{workspaceId}/kqlQuerysets/{kqlQuerysetId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 406 — Items_GetKQLQueryset

## Use this when

- You already know a KQL queryset's id and want its current display name, description, and other properties.
- You want to confirm a KQL queryset still exists in a workspace before acting on it further.
- You need to check which folder a specific KQL queryset currently lives in.
- You want to see whether a sensitivity label or tags are currently applied to a specific KQL queryset.
- You need the default identity configured on a specific KQL queryset.
- You're refreshing a cached record of a single KQL queryset's details after expecting it to have changed.
