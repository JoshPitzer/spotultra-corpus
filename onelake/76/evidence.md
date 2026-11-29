---
plane: OneLake
spotultra_id: "76"
operation_id: OneLakeIceberg_CreateTable
capability: onelake/table-iceberg/create-table
method: POST
path: /iceberg/v1/{prefix}/namespaces/{namespace}/tables
host: onelake.table.fabric.microsoft.com
is_write: true
document: evidence
---

# OneLake 76 — OneLakeIceberg_CreateTable

## Spec source

`tools/sources/authoring/onelake/actions/table-iceberg-post-af46ad61e8c5.json` — the operation located by `"x-spotultra-spotultra-id": "76"` on the OneLake plane.

## Upstream source

- Repository: https://github.com/MicrosoftDocs/fabric-docs.git
- Commit: `3ae7afc73169ac57b874d5aee09217bb35a4f8fc`, committed 2026-11-12
- Location: `docs/onelake/table-apis/iceberg-table-apis-get-started.md` ## Example requests and responses / ### Create table
- https://github.com/MicrosoftDocs/fabric-docs/blob/3ae7afc73169ac57b874d5aee09217bb35a4f8fc/docs/onelake/table-apis/iceberg-table-apis-get-started.md

## Documentation sources

- https://github.com/MicrosoftDocs/fabric-docs/blob/3ae7afc73169ac57b874d5aee09217bb35a4f8fc/docs/onelake/table-apis/iceberg-table-apis-overview.md — Lists this operation among the Iceberg REST Catalog operations the OneLake table endpoint supports and states its limits.
- https://github.com/MicrosoftDocs/fabric-docs/blob/3ae7afc73169ac57b874d5aee09217bb35a4f8fc/docs/onelake/table-apis/iceberg-table-apis-get-started.md — Gives the example request and response for this operation under "Example requests and responses", including its error statuses.
- https://github.com/MicrosoftDocs/fabric-docs/blob/3ae7afc73169ac57b874d5aee09217bb35a4f8fc/docs/onelake/table-apis/table-apis-overview.md — Sets the prerequisites shared by the table APIs: the Azure Storage token audience and the permissions needed for reads and writes.
