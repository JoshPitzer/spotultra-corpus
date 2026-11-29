---
plane: PowerBI
spotultra_id: "272"
operation_id: Profiles_UpdateProfile
capability: tenant-identity/service-principal-profiles/update
method: PUT
path: /v1.0/myorg/profiles/{profileId}
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 272 — Profiles_UpdateProfile

## Use this when

- A customer using an embedded analytics app changes their company or account name, and the profile representing them needs its display name updated to match.
- An app's naming convention for profiles changes, and existing profiles need their display names brought in line with the new convention.
- A profile was created with a placeholder or incorrect display name and needs to be corrected after the fact.
- An onboarding workflow needs to finalize a profile's display name once the customer's real account details become available, replacing a temporary name set at creation time.
