---
plane: OneLake
spotultra_id: "68"
operation_id: OneLakeIceberg_ListTables
capability: onelake/table-iceberg/list-tables
method: GET
path: /iceberg/v1/{prefix}/namespaces/{namespace}/tables
host: onelake.table.fabric.microsoft.com
is_write: false
document: evidence
---
# OneLake 68 — OneLakeIceberg_ListTables

## Spec source

`tools/sources/authoring/onelake/actions/table-iceberg-get-62df9590a39c.json` — the operation located by `"x-spotultra-spotultra-id": "68"` on the OneLake plane.

## Canonical wire key

`OneLake|onelake.table.fabric.microsoft.com|GET|/iceberg/v1/{prefix}/namespaces/{namespace}/tables||`

## Authority

Microsoft's own pinned OneLake table-API documentation (Fabric docs commit 117562257ca0b91d0b8002314ea1e0288c9b85b9, `docs/onelake/table-apis/iceberg-table-apis-get-started.md` and `docs/onelake/table-apis/iceberg-table-apis-overview.md`) fixes this operation's route, method, and worked request/response shape. The pinned Apache Iceberg REST Catalog schema commit e290e998bd7f3a9f59e7f2a407ca1f27891f26b2 (`open-api/rest-catalog-open-api.yaml`) supplies supplemental type detail for the intersected response fields only; it admits no route, write, or field absent from Microsoft's own worked example. Corpus-assigned operation ID `OneLakeIceberg_ListTables`: Microsoft publishes no operation ID for its OneLake table-API operations; this ID is local disambiguation only, not a Microsoft-published identifier. Pinned Microsoft Fabric docs commit 117562257ca0b91d0b8002314ea1e0288c9b85b9, `docs/onelake/onelake-api-parity.md` and `docs/onelake/onelake-access-api.md`, govern OneLake applicability, restrictions, canonical hosts, and the Storage token audience.

## Restrictions

- If the data item type doesn't support schemas, tables are listed under the fixed default `dbo` namespace (iceberg-table-apis-overview.html).
- Requires a prefix returned by Get configuration; namespace hierarchy is flattened and parent is unsupported.
- This operation reads only. Since the fabric-docs update of 2026-11-12 (commit 3ae7afc7), the Iceberg endpoint also creates, commits and drops tables and vends storage credentials: onelake/76, 77, 78 and 79.

## Application-owned decisions

- Durable allocation `onelake/68`.
- Slug `table-iceberg-list-tables`: the operation's first protocol value, then its NFKD-normalized, hyphenated, lowercased operation title.
- Execution identity `either`: application-owned, grounded in the pinned `onelake-access-api.md` "Authorization" section (Microsoft Entra ID bearer-token authentication, not restricted to interactive user sign-in).
