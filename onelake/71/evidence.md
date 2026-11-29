---
plane: OneLake
spotultra_id: "71"
operation_id: OneLakeIceberg_GetConfiguration
capability: onelake/table-iceberg/get-configuration
method: GET
path: /iceberg/v1/config
host: onelake.table.fabric.microsoft.com
is_write: false
document: evidence
---
# OneLake 71 — OneLakeIceberg_GetConfiguration

## Spec source

`tools/sources/authoring/onelake/actions/table-iceberg-get-6a46db0df5c9.json` — the operation located by `"x-spotultra-spotultra-id": "71"` on the OneLake plane.

## Canonical wire key

`OneLake|onelake.table.fabric.microsoft.com|GET|/iceberg/v1/config|warehouse={}|`

## Authority

Microsoft's own pinned OneLake table-API documentation (Fabric docs commit 117562257ca0b91d0b8002314ea1e0288c9b85b9, `docs/onelake/table-apis/iceberg-table-apis-get-started.md` and `docs/onelake/table-apis/iceberg-table-apis-overview.md`) fixes this operation's route, method, and worked request/response shape. The pinned Apache Iceberg REST Catalog schema commit e290e998bd7f3a9f59e7f2a407ca1f27891f26b2 (`open-api/rest-catalog-open-api.yaml`) supplies supplemental type detail for the intersected response fields only; it admits no route, write, or field absent from Microsoft's own worked example. Corpus-assigned operation ID `OneLakeIceberg_GetConfiguration`: Microsoft publishes no operation ID for its OneLake table-API operations; this ID is local disambiguation only, not a Microsoft-published identifier. Pinned Microsoft Fabric docs commit 117562257ca0b91d0b8002314ea1e0288c9b85b9, `docs/onelake/onelake-api-parity.md` and `docs/onelake/onelake-access-api.md`, govern OneLake applicability, restrictions, canonical hosts, and the Storage token audience.

## Application-owned decisions

- Durable allocation `onelake/71`.
- Slug `table-iceberg-get-configuration`: the operation's first protocol value, then its NFKD-normalized, hyphenated, lowercased operation title.
- Execution identity `either`: application-owned, grounded in the pinned `onelake-access-api.md` "Authorization" section (Microsoft Entra ID bearer-token authentication, not restricted to interactive user sign-in).
