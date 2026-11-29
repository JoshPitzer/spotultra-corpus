---
plane: Fabric
spotultra_id: "68"
operation_id: Gateways_ListGateways
capability: gateways/gateways/list
method: GET
path: /v1/gateways
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 68 — Gateways_ListGateways

## Operation

GET `/v1/gateways` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns a list of all the gateways the calling identity has permission for. It covers every gateway type Fabric supports: on-premises data gateways, on-premises gateways running in personal mode, virtual network gateways, and streaming virtual network gateways. Rather than requiring separate calls per gateway type, this single list returns a mixed collection where each entry's `type` field identifies which kind of gateway it is.

The results are paged. Each response page can include a `continuationToken` and a matching `continuationUri`; when either is present it means there are more gateways to retrieve, and the caller passes the token back as the `continuationToken` query parameter to fetch the next page. When a page has no more records to return, both fields are omitted from the response, signaling the end of the list.

## What it returns or changes

The response body is a `value` array of gateway objects. Every gateway object carries at minimum an `id` (the gateway's object ID) and a `type` (one of OnPremises, OnPremisesPersonal, VirtualNetwork, or StreamingVirtualNetwork). Depending on the type, additional fields may be present, such as a display name, the gateway's public key, installed version, number of member gateways, load balancing setting, associated Fabric capacity ID, or virtual network resource details.

The only input parameter is the optional `continuationToken` query parameter, used purely to page through results — it does not filter or change which gateways are eligible to be returned. This operation makes no changes to tenant state; it is a read-only listing call.

## Who can call it and at what scope

Results are scoped to what the caller has permission for, not automatically tenant-wide: the caller must have permissions for the gateway, and the operation returns the gateways the user has permission for. A caller with broad gateway permissions across the tenant will see a broader list than a caller with permissions on only a few gateways.

The required delegated scopes are Gateway.Read.All or Gateway.ReadWrite.All. Supported identities are users, service principals, and managed identities.

## Limitations

The service enforces a rate limit; when exceeded, the API returns a 429 response with a `Retry-After` header indicating how long to wait before retrying. Results are paginated via `continuationToken`/`continuationUri` rather than returned all at once. No other limitations are stated.
