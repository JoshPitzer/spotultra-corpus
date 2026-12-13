---
plane: Fabric
spotultra_id: "863"
operation_id: SemanticViews_List_(beta)
capability: lakehouse/semantic-views/list
method: GET
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/semanticViews?beta=true
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 863 — SemanticViews_List_(beta)

## Commonly confused with

### Fabric 895 — SemanticViews_Publish_(beta)

fabric/895 publishes one semantic view into a Direct Lake semantic model; this operation lists the views that can be published.

Choose Fabric 895 when: you already know the view's name and want the semantic model built or updated.

### Fabric 580 — Items_ListSemanticModels

fabric/580 lists semantic model items in a workspace, including models produced by publishing; this operation lists the authored views inside a lakehouse.

Choose Fabric 580 when: you want the semantic models themselves.

### Fabric 425 — Tables_ListTables

fabric/425 lists a lakehouse's tables; this operation lists its semantic views.

Choose Fabric 425 when: you want the tables.
