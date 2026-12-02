---
plane: OneLake
spotultra_id: "63"
operation_id: OneLakeDelta_GetTable
capability: onelake/table-delta/get-table
method: GET
path: /delta/{workspace}/{item}/api/2.1/unity-catalog/tables/{table}
host: onelake.table.fabric.microsoft.com
is_write: false
document: evidence
---
# OneLake 63 — OneLakeDelta_GetTable

## Spec source

`tools/sources/authoring/onelake/actions/table-delta-get-b146bac7d0e9.json` — the operation located by `"x-spotultra-spotultra-id": "63"` on the OneLake plane.

## Canonical wire key

`OneLake|onelake.table.fabric.microsoft.com|GET|/delta/{workspace}/{item}/api/2.1/unity-catalog/tables/{table}||`

## Authority

Microsoft's own pinned OneLake table-API documentation (Fabric docs commit 117562257ca0b91d0b8002314ea1e0288c9b85b9, `docs/onelake/table-apis/delta-table-apis-get-started.md` and `docs/onelake/table-apis/delta-table-apis-overview.md`) fixes this operation's route, method, and worked request/response shape. The pinned Unity Catalog schema commit b7e84ac1f55f2defe6dee0a374f7df6a5408a9ab (`api/all.yaml`) supplies supplemental type detail for the intersected response fields only; it admits no route, write, or field absent from Microsoft's own worked example. Corpus-assigned operation ID `OneLakeDelta_GetTable`: Microsoft publishes no operation ID for its OneLake table-API operations; this ID is local disambiguation only, not a Microsoft-published identifier. Pinned Microsoft Fabric docs commit 117562257ca0b91d0b8002314ea1e0288c9b85b9, `docs/onelake/onelake-api-parity.md` and `docs/onelake/onelake-access-api.md`, govern OneLake applicability, restrictions, canonical hosts, and the Storage token audience.

## Restrictions

- Fully-qualified vs simple table-name ambiguity (see support_basis): the only worked example uses '<catalog>.<schema>.<table>' (here 'testlh.Lakehouse.dbo.product_table'), not a bare '<table>'. Unresolved whether the bare form is independently accepted for tables without dots in the name.
- 'Other query string parameters required if your schema name or table name contains dots (.)': delta-table-apis-overview.html -- 'If your schema or table name contains dots (.) and is included in the URL, you must also provide other query parameters. For example, when the schema name includes dots, include the catalog_name as a query parameter...' This is a conditional, variable-value-driven requirement (not a fixed discriminator) and is not counted as a required_query_member since it does not apply universally to this route; recorded here as a restriction/nuance per survey instruction not to normalize it away.
- The OneLake Table APIs require that the item's data is stored or mirrored into OneLake -- execution prerequisite.
- Requires a OneLake-backed or mirrored item; Delta names and query parameters follow the documented Unity Catalog compatibility subset.
- Read-only metadata subset; metadata writes are not supported.

## Application-owned decisions

- Durable allocation `onelake/63`.
- Slug `table-delta-get-table`: the operation's first protocol value, then its NFKD-normalized, hyphenated, lowercased operation title.
- Execution identity `either`: application-owned, grounded in the pinned `onelake-access-api.md` "Authorization" section (Microsoft Entra ID bearer-token authentication, not restricted to interactive user sign-in).

## Column type representation

### https://github.com/MicrosoftDocs/fabric-docs/blob/117562257ca0b91d0b8002314ea1e0288c9b85b9/docs/onelake/table-apis/delta-table-apis-get-started.md

The Microsoft OneLake worked table response uses lowercase type names such as `string`, `double` and `date`. These are not the uppercase symbolic labels in the supplemental Unity Catalog ColumnTypeName enum. The contract therefore preserves `type_name` as the returned string, including any type parameters, rather than imposing that closed enum or rewriting the value. String type and presence checks remain in force; the separate data-source-format and nullable table-type constraints are unchanged.
