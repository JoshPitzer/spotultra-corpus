---
plane: PowerBI
spotultra_id: "272"
operation_id: Profiles_UpdateProfile
capability: tenant-identity/service-principal-profiles/update
method: PUT
path: /v1.0/myorg/profiles/{profileId}
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 272 — Profiles_UpdateProfile

## 1. Renaming a profile after a customer rebrands

An end customer of an embedded analytics app changes its company name, and the app wants the profile representing that customer to reflect the new name. Updating the profile's `displayName` keeps the record in sync with the customer's current name.

## 2. Correcting a profile created with the wrong name

A profile was created during onboarding with a placeholder or typo'd display name. Once the mistake is noticed, updating the profile sets its display name to the correct value without needing to delete and recreate it.

## 3. Finalizing a profile's name after onboarding completes

A profile is created early in an onboarding flow with a temporary display name, before the customer's full account details are known. Once those details arrive, updating the profile sets its final, customer-facing display name.
