---
plane: Fabric
spotultra_id: "895"
operation_id: SemanticViews_Publish_(beta)
capability: lakehouse/semantic-views/publish
method: POST
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/semanticViews/{semanticViewName}/publish?beta=true
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 895 — SemanticViews_Publish_(beta)

## Commonly confused with

### Fabric 863 — SemanticViews_List_(beta)

fabric/863 lists the semantic views in a lakehouse; this operation publishes one of them.

Choose Fabric 863 when: you need the view names first.

### Fabric 581 — Items_CreateSemanticModel

fabric/581 creates a semantic model item directly, from a definition you supply; this operation derives a read-only model from a semantic view authored in a lakehouse.

Choose Fabric 581 when: you are creating a semantic model yourself rather than from a semantic view.

### Fabric 587 — Items_UpdateSemanticModelDefinition

fabric/587 replaces a semantic model's definition; a model produced by publishing is changed by editing the semantic view and publishing again.

Choose Fabric 587 when: the model is one you own and edit directly.

### Fabric 416 — BackgroundJobs_RunOnDemandRefreshMaterializedLakeViews

fabric/416 refreshes a lakehouse's materialized lake views; this operation publishes a semantic view.

Choose Fabric 416 when: you want materialized lake views recomputed.
