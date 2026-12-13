---
plane: Fabric
spotultra_id: "895"
operation_id: SemanticViews_Publish_(beta)
capability: lakehouse/semantic-views/publish
method: POST
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/semanticViews/{semanticViewName}/publish?beta=true
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 895 — SemanticViews_Publish_(beta)

## Use this when

- I authored a semantic view in a lakehouse and want a Direct Lake semantic model built from it.
- I changed a semantic view and want its semantic model updated.
- Publishing failed with `SemanticModelNameConflict` or `UnsupportedSemanticViewContent` and I need to know why.
- I want the warnings a semantic view produces, with the source line they point to.
