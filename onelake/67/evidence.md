---
plane: OneLake
spotultra_id: "67"
operation_id: OneLakeIceberg_GetTable
capability: onelake/table-iceberg/get-table
method: GET
path: /iceberg/v1/{prefix}/namespaces/{namespace}/tables/{table}
host: onelake.table.fabric.microsoft.com
is_write: false
document: evidence
---
# OneLake 67 — OneLakeIceberg_GetTable

## Spec source

`tools/sources/authoring/onelake/actions/table-iceberg-get-86accc414016.json` — the operation located by `"x-spotultra-spotultra-id": "67"` on the OneLake plane.

## Canonical wire key

`OneLake|onelake.table.fabric.microsoft.com|GET|/iceberg/v1/{prefix}/namespaces/{namespace}/tables/{table}||`

## Authority

Microsoft's own pinned OneLake table-API documentation (Fabric docs commit 117562257ca0b91d0b8002314ea1e0288c9b85b9, `docs/onelake/table-apis/iceberg-table-apis-get-started.md` and `docs/onelake/table-apis/iceberg-table-apis-overview.md`) fixes this operation's route, method, and worked request/response shape. The pinned Apache Iceberg REST Catalog schema commit e290e998bd7f3a9f59e7f2a407ca1f27891f26b2 (`open-api/rest-catalog-open-api.yaml`) supplies supplemental type detail for the intersected response fields only; it admits no route, write, or field absent from Microsoft's own worked example. Corpus-assigned operation ID `OneLakeIceberg_GetTable`: Microsoft publishes no operation ID for its OneLake table-API operations; this ID is local disambiguation only, not a Microsoft-published identifier. Pinned Microsoft Fabric docs commit 117562257ca0b91d0b8002314ea1e0288c9b85b9, `docs/onelake/onelake-api-parity.md` and `docs/onelake/onelake-access-api.md`, govern OneLake applicability, restrictions, canonical hosts, and the Storage token audience.

## Restrictions

- Requires a prefix returned by Get configuration; namespace hierarchy is flattened and parent is unsupported.
- This operation reads only. Since the fabric-docs update of 2026-11-12 (commit 3ae7afc7), the Iceberg endpoint also creates, commits and drops tables and vends storage credentials: onelake/76, 77, 78 and 79.

## Application-owned decisions

- Durable allocation `onelake/67`.
- Slug `table-iceberg-get-table`: the operation's first protocol value, then its NFKD-normalized, hyphenated, lowercased operation title.
- Execution identity `either`: application-owned, grounded in the pinned `onelake-access-api.md` "Authorization" section (Microsoft Entra ID bearer-token authentication, not restricted to interactive user sign-in).
