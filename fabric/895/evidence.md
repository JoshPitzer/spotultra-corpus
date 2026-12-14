---
plane: Fabric
spotultra_id: "895"
operation_id: SemanticViews_Publish_(beta)
capability: lakehouse/semantic-views/publish
method: POST
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/semanticViews/{semanticViewName}/publish?beta=true
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 895 — SemanticViews_Publish_(beta)

## Spec source

`tools/sources/authoring/lakehouse/actions/semantic-views.json` — the operation located by `"x-spotultra-spotultra-id": "895"` on the Fabric plane.

## Upstream source

- Repository: https://github.com/microsoft/fabric-rest-api-specs.git
- Commit: `f9be01fed991e2cb7d96f003dbd0ca09efaf870a`, committed 2026-12-08
- Location: `lakehouse/swagger.json` paths["/workspaces/{workspaceId}/lakehouses/{lakehouseId}/semanticViews/{semanticViewName}/publish?beta=true"].post
- https://github.com/microsoft/fabric-rest-api-specs/blob/f9be01fed991e2cb7d96f003dbd0ca09efaf870a/lakehouse/swagger.json

## Maintained response shape

The maintained publish response uses `lakehouse.PublishedSemanticModelReference`, with returned `id` and `workspaceId`; it does not apply the request item-reference discriminator to this result. See the operation’s maintained spec record named above.
