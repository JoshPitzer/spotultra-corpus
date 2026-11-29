---
plane: OneLake
spotultra_id: "62"
operation_id: OneLakeDelta_ListSchemas
capability: onelake/table-delta/list-schemas
method: GET
path: /delta/{workspace}/{item}/api/2.1/unity-catalog/schemas
host: onelake.table.fabric.microsoft.com
is_write: false
document: evidence
---
# OneLake 62 — OneLakeDelta_ListSchemas

## Spec source

`tools/sources/authoring/onelake/actions/table-delta-get-d48a6a6ecbca.json` — the operation located by `"x-spotultra-spotultra-id": "62"` on the OneLake plane.

## Canonical wire key

`OneLake|onelake.table.fabric.microsoft.com|GET|/delta/{workspace}/{item}/api/2.1/unity-catalog/schemas|catalog_name={}|`

## Authority

Microsoft's own pinned OneLake table-API documentation (Fabric docs commit 117562257ca0b91d0b8002314ea1e0288c9b85b9, `docs/onelake/table-apis/delta-table-apis-get-started.md` and `docs/onelake/table-apis/delta-table-apis-overview.md`) fixes this operation's route, method, and worked request/response shape. The pinned Unity Catalog schema commit b7e84ac1f55f2defe6dee0a374f7df6a5408a9ab (`api/all.yaml`) supplies supplemental type detail for the intersected response fields only; it admits no route, write, or field absent from Microsoft's own worked example. Corpus-assigned operation ID `OneLakeDelta_ListSchemas`: Microsoft publishes no operation ID for its OneLake table-API operations; this ID is local disambiguation only, not a Microsoft-published identifier. Pinned Microsoft Fabric docs commit 117562257ca0b91d0b8002314ea1e0288c9b85b9, `docs/onelake/onelake-api-parity.md` and `docs/onelake/onelake-access-api.md`, govern OneLake applicability, restrictions, canonical hosts, and the Storage token audience.

## Restrictions

- The OneLake Table APIs require that the item's data is stored or mirrored into OneLake (onelakecatalog-overview.html) -- execution prerequisite, not identity-affecting.
- If the data item type doesn't support schemas, a fixed default schema named `dbo` is returned (delta-table-apis-overview.html).
- Read-only metadata surface: 'Only the operations listed in Delta table API operations are supported today. Operations that handle metadata write operations aren't yet supported by the OneLake table Delta API endpoint.' (informational; this GET operation is itself read-only and is unaffected.)
- Requires a OneLake-backed or mirrored item; Delta names and query parameters follow the documented Unity Catalog compatibility subset.
- Read-only metadata subset; metadata writes are not supported.

## Schema-enabled lakehouses

- https://github.com/MicrosoftDocs/fabric-docs/blob/117562257ca0b91d0b8002314ea1e0288c9b85b9/docs/data-engineering/lakehouse-schemas.md: To list tables, schemas, or get table details, use the OneLake table APIs for Delta.
- https://learn.microsoft.com/en-us/fabric/data-engineering/lakehouse-api#list-the-tables-in-a-lakehouse: Microsoft states that the Fabric List Tables endpoint (Fabric 425) answers a schema-enabled lakehouse with HTTP 400 `UnsupportedOperationForSchemasEnabledLakehouse` and that such a lakehouse's tables are listed with these OneLake table APIs. Read on 2026-11-26; not in the documentation at the pinned commit.

## Application-owned decisions

- Durable allocation `onelake/62`.
- Slug `table-delta-list-schemas`: the operation's first protocol value, then its NFKD-normalized, hyphenated, lowercased operation title.
- Execution identity `either`: application-owned, grounded in the pinned `onelake-access-api.md` "Authorization" section (Microsoft Entra ID bearer-token authentication, not restricted to interactive user sign-in).
