---
plane: PowerBI
spotultra_id: "268"
operation_id: Profiles_GetProfiles
capability: tenant-identity/service-principal-profiles/list
method: GET
path: /v1.0/myorg/profiles
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 268 — Profiles_GetProfiles

## 1. Enumerating the profiles an embedding app already owns

A multi-tenant Power BI Embedded application, authenticating as its own service principal, needs a full list of the profiles it has already created for its end customers before deciding whether to create a new one. Calling this operation as that service principal returns exactly the profiles it owns.

## 2. Looking up a profile by name instead of by ID

An application only knows a customer's display name, not the profile's ID, and needs to find the matching profile before using it. Using the `$filter` parameter on this operation returns the profile matching that display name.

## 3. Paging through a large set of owned profiles

A service principal has accumulated a large number of profiles over time and needs to process them in batches for a reconciliation job. Using the `$top` and `$skip` parameters on this operation lets the job page through its own profile list a chunk at a time.
