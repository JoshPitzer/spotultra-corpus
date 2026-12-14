---
plane: Fabric
spotultra_id: "907"
operation_id: Items_Initialize_Share_(beta)
capability: shares/share/initialize-share
method: POST
path: /v1/workspaces/{workspaceId}/shares/{shareId}/initializeShare?beta=true
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 907 — Items_Initialize_Share_(beta)

## Spec source

`tools/sources/authoring/shares/actions/share.json` — the operation located by `"x-spotultra-spotultra-id": "907"` on the Fabric plane.

## Upstream source

- Repository: https://github.com/microsoft/fabric-rest-api-specs.git
- Commit: `f9be01fed991e2cb7d96f003dbd0ca09efaf870a`, committed 2026-12-08
- Location: `share/swagger.json` paths["/workspaces/{workspaceId}/shares/{shareId}/initializeShare?beta=true"].post
- https://github.com/microsoft/fabric-rest-api-specs/blob/f9be01fed991e2cb7d96f003dbd0ca09efaf870a/share/swagger.json

## Maintained eligibility and requirements

The maintained initialization request requires at least one share policy. Recipient resolution and asset read access remain separate prerequisites.
