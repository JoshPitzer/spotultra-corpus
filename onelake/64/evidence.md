---
plane: OneLake
spotultra_id: "64"
operation_id: OneLakeDelta_ListTables
capability: onelake/table-delta/list-tables
method: GET
path: /delta/{workspace}/{item}/api/2.1/unity-catalog/tables
host: onelake.table.fabric.microsoft.com
is_write: false
document: evidence
---
# OneLake 64 — OneLakeDelta_ListTables

## Spec source

`tools/sources/authoring/onelake/actions/table-delta-get-e3025078b337.json` — the operation located by `"x-spotultra-spotultra-id": "64"` on the OneLake plane.

## Canonical wire key

`OneLake|onelake.table.fabric.microsoft.com|GET|/delta/{workspace}/{item}/api/2.1/unity-catalog/tables|catalog_name={}&schema_name={}|`

## Authority

Microsoft's own pinned OneLake table-API documentation (Fabric docs commit 117562257ca0b91d0b8002314ea1e0288c9b85b9, `docs/onelake/table-apis/delta-table-apis-get-started.md` and `docs/onelake/table-apis/delta-table-apis-overview.md`) fixes this operation's route, method, and worked request/response shape. The pinned Unity Catalog schema commit b7e84ac1f55f2defe6dee0a374f7df6a5408a9ab (`api/all.yaml`) supplies supplemental type detail for the intersected response fields only; it admits no route, write, or field absent from Microsoft's own worked example. Corpus-assigned operation ID `OneLakeDelta_ListTables`: Microsoft publishes no operation ID for its OneLake table-API operations; this ID is local disambiguation only, not a Microsoft-published identifier. Pinned Microsoft Fabric docs commit 117562257ca0b91d0b8002314ea1e0288c9b85b9, `docs/onelake/onelake-api-parity.md` and `docs/onelake/onelake-access-api.md`, govern OneLake applicability, restrictions, canonical hosts, and the Storage token audience.

## Restrictions

- The OneLake Table APIs require that the item's data is stored or mirrored into OneLake -- execution prerequisite.
- Read-only metadata surface (informational; unaffected, this is already a GET).
- Requires a OneLake-backed or mirrored item; Delta names and query parameters follow the documented Unity Catalog compatibility subset.
- Read-only metadata subset; metadata writes are not supported.

## Schema-enabled lakehouses

- https://github.com/MicrosoftDocs/fabric-docs/blob/117562257ca0b91d0b8002314ea1e0288c9b85b9/docs/data-engineering/lakehouse-schemas.md: To list tables, schemas, or get table details, use the OneLake table APIs for Delta.
- https://learn.microsoft.com/en-us/fabric/data-engineering/lakehouse-api#list-the-tables-in-a-lakehouse: Microsoft states that the Fabric List Tables endpoint (Fabric 425) answers a schema-enabled lakehouse with HTTP 400 `UnsupportedOperationForSchemasEnabledLakehouse` and that such a lakehouse's tables are listed with these OneLake table APIs. Read on 2026-11-26; not in the documentation at the pinned commit.
- https://github.com/MicrosoftDocs/fabric-docs/blob/117562257ca0b91d0b8002314ea1e0288c9b85b9/docs/onelake/table-apis/delta-table-apis-overview.md: a data item without schemas, such as a lakehouse without schemas, is given a fixed `dbo` schema that holds all its tables.

## Application-owned decisions

- Durable allocation `onelake/64`.
- Slug `table-delta-list-tables`: the operation's first protocol value, then its NFKD-normalized, hyphenated, lowercased operation title.
- Execution identity `either`: application-owned, grounded in the pinned `onelake-access-api.md` "Authorization" section (Microsoft Entra ID bearer-token authentication, not restricted to interactive user sign-in).

## Column type representation

### https://github.com/MicrosoftDocs/fabric-docs/blob/117562257ca0b91d0b8002314ea1e0288c9b85b9/docs/onelake/table-apis/delta-table-apis-get-started.md

The Microsoft OneLake worked table response uses lowercase type names such as `string`, `double` and `date`. These are not the uppercase symbolic labels in the supplemental Unity Catalog ColumnTypeName enum. The contract therefore preserves `type_name` as the returned string, including any type parameters, rather than imposing that closed enum or rewriting the value. String type and presence checks remain in force; the separate data-source-format and nullable table-type constraints are unchanged.
