---
plane: OneLake
spotultra_id: "82"
operation_id: OneLakeTable_SetAdditionalMetadata
capability: onelake/table-metadata/set-additional-metadata
method: POST
path: /common/v1/{workspaceId}/{itemId}/schemas/{schemaName}/tables/{tableName}/additionalMetadata
host: onelake.table.fabric.microsoft.com
is_write: true
document: evidence
---

# OneLake 82 — OneLakeTable_SetAdditionalMetadata

## Spec source

`tools/sources/authoring/onelake/actions/table-common-post-9c55ca71584b.json` — the operation located by `"x-spotultra-spotultra-id": "82"` on the OneLake plane.

## Upstream source

- Repository: https://github.com/MicrosoftDocs/fabric-docs.git
- Commit: `3ae7afc73169ac57b874d5aee09217bb35a4f8fc`, committed 2026-11-12
- Location: `docs/onelake/table-apis/additional-table-metadata.md` ## Write additional metadata
- https://github.com/MicrosoftDocs/fabric-docs/blob/3ae7afc73169ac57b874d5aee09217bb35a4f8fc/docs/onelake/table-apis/additional-table-metadata.md

## Documentation sources

- https://github.com/MicrosoftDocs/fabric-docs/blob/3ae7afc73169ac57b874d5aee09217bb35a4f8fc/docs/onelake/table-apis/additional-table-metadata.md — Defines this preview operation's route, request fields and limits, its whole-replacement behaviour, shortcut behaviour and error shape.
- https://github.com/MicrosoftDocs/fabric-docs/blob/3ae7afc73169ac57b874d5aee09217bb35a4f8fc/docs/onelake/table-apis/table-apis-overview.md — Sets the shared table API prerequisites, including the Azure Storage token audience and the write access needed for writes.
