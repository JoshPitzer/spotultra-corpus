---
plane: Fabric
spotultra_id: "863"
operation_id: SemanticViews_List_(beta)
capability: lakehouse/semantic-views/list
method: GET
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/semanticViews?beta=true
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 863 — SemanticViews_List_(beta)

## 1. Publishing everything

A deployment script lists a lakehouse's semantic views with fabric/863 and publishes each one by `name` with fabric/895.

## 2. Finding the right name

An analyst knows a view about sales exists but not its exact name. They list the views with fabric/863 and pass the matching `name` to fabric/895.
