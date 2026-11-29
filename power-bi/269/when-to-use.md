---
plane: PowerBI
spotultra_id: "269"
operation_id: Profiles_CreateProfile
capability: tenant-identity/service-principal-profiles/create
method: POST
path: /v1.0/myorg/profiles
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 269 — Profiles_CreateProfile

## Use this when

- A multi-tenant embedding application onboards a new end customer and needs a fresh, isolated service principal profile to own that customer's workspaces and items.
- An app needs to provision a distinct identity under its own service principal for a new tenant, rather than reusing an existing profile.
- A SaaS product built on Power BI Embedded is scaling up and needs to create additional profiles as its customer base grows, up to its service principal's 100,000-profile limit.
- An automated onboarding pipeline creates a named profile for each new customer signup as part of setting up their embedded analytics environment.
