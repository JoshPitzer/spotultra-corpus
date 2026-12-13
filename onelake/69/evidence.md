---
plane: OneLake
spotultra_id: "69"
operation_id: OneLakeIceberg_GetNamespace
capability: onelake/table-iceberg/get-namespace
method: GET
path: /iceberg/v1/{prefix}/namespaces/{namespace}
host: onelake.table.fabric.microsoft.com
is_write: false
document: evidence
---
# OneLake 69 — OneLakeIceberg_GetNamespace

## Spec source

`tools/sources/authoring/onelake/actions/table-iceberg-get-7093d692c2a8.json` — the operation located by `"x-spotultra-spotultra-id": "69"` on the OneLake plane.

## Canonical wire key

`OneLake|onelake.table.fabric.microsoft.com|GET|/iceberg/v1/{prefix}/namespaces/{namespace}||`

## Authority

Microsoft's own pinned OneLake table-API documentation (Fabric docs commit 117562257ca0b91d0b8002314ea1e0288c9b85b9, `docs/onelake/table-apis/iceberg-table-apis-get-started.md` and `docs/onelake/table-apis/iceberg-table-apis-overview.md`) fixes this operation's route, method, and worked request/response shape. The pinned Apache Iceberg REST Catalog schema commit e290e998bd7f3a9f59e7f2a407ca1f27891f26b2 (`open-api/rest-catalog-open-api.yaml`) supplies supplemental type detail for the intersected response fields only; it admits no route, write, or field absent from Microsoft's own worked example. Corpus-assigned operation ID `OneLakeIceberg_GetNamespace`: Microsoft publishes no operation ID for its OneLake table-API operations; this ID is local disambiguation only, not a Microsoft-published identifier. Pinned Microsoft Fabric docs commit 117562257ca0b91d0b8002314ea1e0288c9b85b9, `docs/onelake/onelake-api-parity.md` and `docs/onelake/onelake-access-api.md`, govern OneLake applicability, restrictions, canonical hosts, and the Storage token audience.

## Restrictions

- If the data item type doesn't support schemas, a fixed default namespace named `dbo` is returned/supported here in place of a real schema (iceberg-table-apis-overview.html: 'If the data item doesn't support schemas, a fixed schema named dbo is supported here.').
- Requires a prefix returned by Get configuration; namespace hierarchy is flattened and parent is unsupported.
- This operation reads only. Since the fabric-docs update of 2026-11-12 (commit 3ae7afc7), the Iceberg endpoint also creates, commits and drops tables and vends storage credentials: onelake/76, 77, 78 and 79.
- Namespace create and drop are unsupported on the OneLake Iceberg endpoint: the overview at fabric-docs commit `ac13761e` (2026-12-11), section 'Current limitations, considerations', limits support to the operations it lists, which do not include them, although the Iceberg REST Catalog standard defines them and OneLake's configuration answer lists them among its endpoints (observed 2026-12-12).

## Application-owned decisions

- Durable allocation `onelake/69`.
- Slug `table-iceberg-get-namespace`: the operation's first protocol value, then its NFKD-normalized, hyphenated, lowercased operation title.
- Execution identity `either`: application-owned, grounded in the pinned `onelake-access-api.md` "Authorization" section (Microsoft Entra ID bearer-token authentication, not restricted to interactive user sign-in).
