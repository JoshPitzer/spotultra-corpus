---
plane: OneLake
spotultra_id: "65"
operation_id: OneLakeDelta_SchemaExists
capability: onelake/table-delta/schema-exists-head
method: HEAD
path: /delta/{workspace}/{item}/api/2.1/unity-catalog/schemas/{schema}
host: onelake.table.fabric.microsoft.com
is_write: false
document: evidence
---
# OneLake 65 — OneLakeDelta_SchemaExists

## Spec source

`tools/sources/authoring/onelake/actions/table-delta-head-8b79cab054c3.json` — the operation located by `"x-spotultra-spotultra-id": "65"` on the OneLake plane.

## Canonical wire key

`OneLake|onelake.table.fabric.microsoft.com|HEAD|/delta/{workspace}/{item}/api/2.1/unity-catalog/schemas/{schema}||`

## Authority

Microsoft's own pinned OneLake table-API documentation (Fabric docs commit 117562257ca0b91d0b8002314ea1e0288c9b85b9, `docs/onelake/table-apis/delta-table-apis-get-started.md` and `docs/onelake/table-apis/delta-table-apis-overview.md`) fixes this operation's route, method, and worked request/response shape. The pinned Unity Catalog schema commit b7e84ac1f55f2defe6dee0a374f7df6a5408a9ab (`api/all.yaml`) supplies supplemental type detail for the intersected response fields only; it admits no route, write, or field absent from Microsoft's own worked example. Corpus-assigned operation ID `OneLakeDelta_SchemaExists`: Microsoft publishes no operation ID for its OneLake table-API operations; this ID is local disambiguation only, not a Microsoft-published identifier. Pinned Microsoft Fabric docs commit 117562257ca0b91d0b8002314ea1e0288c9b85b9, `docs/onelake/onelake-api-parity.md` and `docs/onelake/onelake-access-api.md`, govern OneLake applicability, restrictions, canonical hosts, and the Storage token audience.

## Restrictions

- Delta overview's own 'Other query string parameters required if your schema name or table name contains dots' note explicitly names THIS route as its example: 'when the schema name includes dots, include the catalog_name as a query parameter in the API call to check whether the schema exists.' -- a conditional, variable-value-driven requirement, not a fixed discriminator; not counted as a required_query_member since it applies only when the schema name contains dots.
- No worked request/response example exists for this route: exact success/failure status codes and response headers are unconfirmed -- carried forward as a proof gap (finding items 9-10).
- Requires a OneLake-backed or mirrored item; Delta names and query parameters follow the documented Unity Catalog compatibility subset.
- Read-only metadata subset; metadata writes are not supported.

## Application-owned decisions

- Durable allocation `onelake/65`.
- Slug `table-delta-schema-exists-head`: the operation's first protocol value, then its NFKD-normalized, hyphenated, lowercased operation title.
- Execution identity `either`: application-owned, grounded in the pinned `onelake-access-api.md` "Authorization" section (Microsoft Entra ID bearer-token authentication, not restricted to interactive user sign-in).
