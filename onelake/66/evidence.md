---
plane: OneLake
spotultra_id: "66"
operation_id: OneLakeDelta_TableExists
capability: onelake/table-delta/table-exists-head
method: HEAD
path: /delta/{workspace}/{item}/api/2.1/unity-catalog/tables/{table}
host: onelake.table.fabric.microsoft.com
is_write: false
document: evidence
---
# OneLake 66 — OneLakeDelta_TableExists

## Spec source

`tools/sources/authoring/onelake/actions/table-delta-head-94db857e46b2.json` — the operation located by `"x-spotultra-spotultra-id": "66"` on the OneLake plane.

## Canonical wire key

`OneLake|onelake.table.fabric.microsoft.com|HEAD|/delta/{workspace}/{item}/api/2.1/unity-catalog/tables/{table}||`

## Authority

Microsoft's own pinned OneLake table-API documentation (Fabric docs commit 117562257ca0b91d0b8002314ea1e0288c9b85b9, `docs/onelake/table-apis/delta-table-apis-get-started.md` and `docs/onelake/table-apis/delta-table-apis-overview.md`) fixes this operation's route, method, and worked request/response shape. The pinned Unity Catalog schema commit b7e84ac1f55f2defe6dee0a374f7df6a5408a9ab (`api/all.yaml`) supplies supplemental type detail for the intersected response fields only; it admits no route, write, or field absent from Microsoft's own worked example. Corpus-assigned operation ID `OneLakeDelta_TableExists`: Microsoft publishes no operation ID for its OneLake table-API operations; this ID is local disambiguation only, not a Microsoft-published identifier. Pinned Microsoft Fabric docs commit 117562257ca0b91d0b8002314ea1e0288c9b85b9, `docs/onelake/onelake-api-parity.md` and `docs/onelake/onelake-access-api.md`, govern OneLake applicability, restrictions, canonical hosts, and the Storage token audience.

## Restrictions

- Same conditional dots-in-name query-parameter nuance as the related authority operation set applies by the overview page's general statement (schema or TABLE name containing dots requires additional query parameters); not counted as a required_query_member since conditional.
- Fully-qualified vs simple table-name ambiguity noted for the related authority operation set (Get table) plausibly extends to this route (no worked example to confirm either way for the HEAD form specifically).
- No worked request/response example exists for this route: exact success/failure status codes and response headers are unconfirmed -- carried forward as a proof gap (finding items 9-10).
- Requires a OneLake-backed or mirrored item; Delta names and query parameters follow the documented Unity Catalog compatibility subset.
- Read-only metadata subset; metadata writes are not supported.

## Application-owned decisions

- Durable allocation `onelake/66`.
- Slug `table-delta-table-exists-head`: the operation's first protocol value, then its NFKD-normalized, hyphenated, lowercased operation title.
- Execution identity `either`: application-owned, grounded in the pinned `onelake-access-api.md` "Authorization" section (Microsoft Entra ID bearer-token authentication, not restricted to interactive user sign-in).
