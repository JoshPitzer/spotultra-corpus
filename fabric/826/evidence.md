---
plane: Fabric
spotultra_id: "826"
operation_id: Items_BulkExportItemDefinitions
capability: fabric-items/bulk/export-definitions
method: POST
path: /v1/workspaces/{workspaceId}/items/bulkExportDefinitions
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 826 — Items_BulkExportItemDefinitions

## Spec source

`tools/sources/authoring/fabric-items/actions/bulk.json` — the operation located by `"x-spotultra-spotultra-id": "826"` on the Fabric plane.

## Upstream source

- Repository: https://github.com/microsoft/fabric-rest-api-specs.git
- Commit: `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10
- Location: `platform/swagger.json` paths["/workspaces/{workspaceId}/items/bulkExportDefinitions"].post
- https://github.com/microsoft/fabric-rest-api-specs/blob/3f8600f9cbe3105b91015db31a6cd96915eeebd4/platform/swagger.json

## Documentation sources

### `tools/sources/authoring/fabric-items/actions/bulk.json` (spec record)

The spec copy makes `mode` a discriminator of the request body, an edit made in the corpus. Microsoft's schema lists `items` beside `mode` without saying when it is needed, but online testing showed that the service refuses a request in mode Selective that lists no items: "The service refuses a Selective request without items with HTTP 400 InvalidInput, \"Requested items must be specified on selective mode.\", as seen in online testing." (`definitions["platform.BulkExportSelectiveItemDefinitionsRequest"].description`). The Selective subtype therefore requires `items`, and the All subtype adds nothing: "every supported item is exported, and no items are listed." (`definitions["platform.BulkExportAllItemDefinitionsRequest"].description`). The contract carries this as its `mode` discriminator, and the value-source file as a choice between the two modes.
