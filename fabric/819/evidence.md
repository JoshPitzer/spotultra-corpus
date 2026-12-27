---
plane: Fabric
spotultra_id: "819"
operation_id: Items_UpdateCustomStreamConnectorDefinition
capability: eventstream/custom-stream-connector/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/customStreamConnectors/{customStreamConnectorId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 819 — Items_UpdateCustomStreamConnectorDefinition

## Spec source

`tools/sources/authoring/eventstream/actions/custom-stream-connector.json` — the operation located by `"x-spotultra-spotultra-id": "819"` on the Fabric plane.

## Upstream source

- Repository: https://github.com/microsoft/fabric-rest-api-specs.git
- Commit: `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10
- Location: `customStreamConnector/swagger.json` paths["/workspaces/{workspaceId}/customStreamConnectors/{customStreamConnectorId}/updateDefinition"].post
- https://github.com/microsoft/fabric-rest-api-specs/blob/3f8600f9cbe3105b91015db31a6cd96915eeebd4/customStreamConnector/swagger.json

## Service behaviour

On 2026-12-24 (UTC), in a development tenant, stored versions left out of an update stayed, and an icon left out was gone. An update without `connector.json` was refused. A stored version sent with other content was refused with 400, and the description and icon of that request had changed when read back.
