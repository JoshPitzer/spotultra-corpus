---
plane: PowerBI
spotultra_id: "288"
operation_id: Gateways_GetGatewayClusterDatasources
capability: gateways/gateway-datasources/list-cluster-datasources
method: GET
path: /v2.0/myorg/me/gatewayClusterDatasources
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 288 — Gateways_GetGatewayClusterDatasources

## Spec source

`tools/sources/authoring/gateways/actions/gateway-datasources.json` — the operation located by `"x-spotultra-spotultra-id": "288"` on the Power BI plane.

## Documentation sources

**No Microsoft REST reference page or published OpenAPI/schema document for this `/v2.0` route was located.** Every fact below rests on Microsoft implementation, guidance, or cmdlet authority and is recorded at that strength, never as schema.

### Route, host and audience

`GET https://api.powerbi.com/v2.0/myorg/me/gatewayClusterDatasources`, with `me` a literal segment. Sovereign hosts `api.powerbigov.us`, `api.powerbi.cn`, `api.high.powerbigov.us`, `api.mil.powerbigov.us`. Audience `https://analysis.windows.net/powerbi/api`, the plane default; a Fabric token is also accepted per pinned guidance. The API version lives inside the path, so no new host or base path is required.

### Identity

Delegated, signed-in user, proven. Results are scoped to that user by the literal `me`. Application support, required scopes, and tenant restrictions are **unresolved** — no located first-party source states them.

### Request

Headers: `Authorization: Bearer <token>`. Query: `$expand`, optional, observed value `users`; its full accepted value set is **unresolved**, so it is authored as a plain string and no closed set is declared. **No server-side filter parameter exists in any first-party source.** Both Microsoft integrations filter on the client — one compares `item.Id` in memory, the other applies `value[?id=='{connId}']` to the returned body. That client-side filtering is not converted into an invented server query parameter here.

### Response

`200` with a root object carrying a `value` array; two independent Microsoft-published sources read exactly that shape, and `value` is present in every located sample. Members: `value[].id` (string, camelCase) and `value[].clusterId` (string, camelCase) are the minimum truthful selectable identity; `value[].datasourceName` (string) and `value[].gatewayType` (string) are observed. `TenantCloud` is the `gatewayType` value Microsoft's own script uses to select cloud records; the complete value set is **unresolved**, so no closed `gatewayType` enum is authored.

### The join to the Fabric connection identity

Microsoft's own published integration and authoring guidance both treat the v2 item's `id` as the plain Fabric connection GUID: one matches `ds.Id` against a connection ID, the other evaluates `value[?id=='{connId}']` where `{connId}` is the `.id` from `GET /v1/connections`. **No Microsoft normative REST schema states the identity equivalence**, and it is recorded at exactly that strength. The Fabric `gatewayId` and the Power BI `ClusterId` are distinct identifiers documented by different services and are not equated.

### Cloud applicability

ShareableCloud is supported: one source describes the service as retrieving `ClusterId` for cloud data sources, another prescribes this route for a `connectivityType: ShareableCloud` connection, and a third selects `gatewayType == "TenantCloud"` records.

## Unresolved

- **Pagination.** No first-party source names a continuation token, link, or paging parameter. One source's prose calls the array "paginated" but names no mechanism, which is not enough to state a paging contract. No pagination is declared.
- **Requiredness, nullability and format.** No schema authority declares them. Both `id` and `clusterId` are modelled as plain `string` by Microsoft's own client and are GUID-shaped in every located sample, but no normative `format: uuid` declaration exists and none is recorded.
- **`value[].datasourceReference`.** Named by one source only, shape unresolved; it is therefore not authored.
- **Application support, required scopes and tenant restrictions.**
- **The per-ID route** `GET .../gatewayClusterDatasources/{datasourceId}` is deliberately not in the corpus. Its existence remains unresolved; the exclusion is a scope disposition, not a non-existence claim.

## Upstream behaviour, not an HTTP or projection concern

Newly created connections may take seconds to surface in this collection; the guidance prescribes retrying the list, states that an empty result after roughly 30 seconds indicates a connection-lifecycle problem rather than a lookup problem, and records that Microsoft caches the collection for about five minutes. None of this is HTTP pagination and none of it is a retry policy of this operation.
