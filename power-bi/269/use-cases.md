---
plane: PowerBI
spotultra_id: "269"
operation_id: Profiles_CreateProfile
capability: tenant-identity/service-principal-profiles/create
method: POST
path: /v1.0/myorg/profiles
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 269 — Profiles_CreateProfile

## 1. Onboarding a new customer in an embedded analytics app

A SaaS product built on Power BI Embedded signs up a new customer and needs a dedicated identity to own that customer's workspaces and reports, isolated from every other customer. Creating a new service principal profile with a display name for the customer gives them that isolated identity.

## 2. Provisioning a profile ahead of workspace setup

Before an automated setup script can create a workspace for a new tenant, it needs a profile to assign as that workspace's owner. Calling this operation first produces the profile ID the rest of the setup script needs.

## 3. Scaling out profiles as a customer base grows

A growing embedding solution keeps adding named profiles as it signs up more end customers, tracking how close it is getting to its service principal's 100,000-profile ceiling. Each new customer triggers a call to this operation to create their profile.
