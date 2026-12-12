---
plane: Fabric
spotultra_id: "895"
operation_id: SemanticViews_Publish_(beta)
capability: lakehouse/semantic-views/publish
method: POST
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/semanticViews/{semanticViewName}/publish?beta=true
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 895 — SemanticViews_Publish_(beta)

## 1. First publish

An analyst lists the lakehouse's semantic views with fabric/863 and publishes `SalesView` with fabric/895; the response's `semanticModel` reference is used to open the model with fabric/583.

## 2. Republishing after an edit

After changing a measure in the authored view, the analyst calls fabric/895 again; the same semantic model is updated and no duplicate appears.

## 3. Fixing a name clash

fabric/895 fails with `SemanticModelNameConflict` because someone created a model of that name by hand. The owner renames the hand-made model with fabric/584 and publishes again.
