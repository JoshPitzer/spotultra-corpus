---
plane: Fabric
spotultra_id: "44"
operation_id: Domains_ListDomains
capability: domains/domains/list
method: GET
path: /v1/domains
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 44 — Domains_ListDomains

## Operation

GET `/v1/domains` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the tenant's domains as seen through the calling identity's own, standard read access — the caller-scoped list call, distinct from the Fabric-administrator tenant-wide listing. Each domain is returned as a lightweight record with its ID, display name, description, and parent domain ID (identifying it as a subdomain when set).

Results can span multiple pages: when more domains remain, the response includes a continuation token and URI that a follow-up request supplies back as the `continuationToken` query parameter to retrieve the next page.

This is the core, non-administrative domains listing — it does not require Fabric-administrator permissions and is not the same call as the tenant-wide administrative listing at the admin path.

## What it returns or changes

Returns a `Domains` wrapper object: a `value` array of domains (id, displayName, description, parentDomainId), plus `continuationToken` and `continuationUri` when more results remain. Supply the returned `continuationToken` as the `continuationToken` query parameter to fetch the next page.

## Who can call it and at what scope

Results are scoped to the calling identity's own read access, not tenant-wide. Requires the delegated scope Domain.Read.All. Supported identities: user, service principal, and managed identity — all documented as supported. No Fabric-administrator permission is documented for this call, which is what distinguishes it from the tenant-wide administrative listing.

## Limitations

Results are paginated via `continuationToken`/`continuationUri`; fetch subsequent pages by passing the returned token back as the `continuationToken` query parameter. No specific requests-per-minute figure is documented for this endpoint; a 429 Too Many Requests with a `Retry-After` header is returned if the service's general rate limit is exceeded.
