---
plane: Fabric
spotultra_id: "342"
operation_id: Items_UpdateGraphQuerySetDefinition
capability: graph/graph-queryset/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/graphQuerySets/{graphQuerySetId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 342 — Items_UpdateGraphQuerySetDefinition

## Use this when

- You need to replace all the saved queries inside a graph queryset with a new set, in one call.
- You're pushing an updated version of a graph queryset's definition from source control or another environment.
- You want to overwrite a graph queryset's graph instance reference and queries after reworking them elsewhere.
- You need the .platform metadata to be applied alongside a definition update, rather than editing metadata separately.
