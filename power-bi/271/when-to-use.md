---
plane: PowerBI
spotultra_id: "271"
operation_id: Profiles_GetProfile
capability: tenant-identity/service-principal-profiles/get
method: GET
path: /v1.0/myorg/profiles/{profileId}
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 271 — Profiles_GetProfile

## Use this when

- An application already has a specific profile ID on record and needs to confirm the profile still exists and check its current display name.
- A service needs to fetch a single customer's profile details right before using it, rather than pulling the caller's entire profile list.
- An app needs to verify that a stored profile ID still belongs to its service principal before relying on it in a workflow.
- A support or diagnostics tool needs to look up one profile's display name given its ID, as part of investigating an issue for a single customer.
