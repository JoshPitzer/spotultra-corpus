---
plane: PowerBI
spotultra_id: "271"
operation_id: Profiles_GetProfile
capability: tenant-identity/service-principal-profiles/get
method: GET
path: /v1.0/myorg/profiles/{profileId}
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 271 — Profiles_GetProfile

## 1. Confirming a stored profile ID is still valid

An application keeps a customer's profile ID on file and, before using it to provision a new workspace, wants to confirm the profile still exists and belongs to its service principal. Fetching the profile by ID returns its current details or fails if it's no longer valid.

## 2. Displaying a customer's current profile name

A support tool needs to show the current display name of a specific customer's profile when investigating a ticket, given only the profile's ID from a log entry. This operation returns exactly that profile's details.

## 3. Checking a profile before renaming it

Before renaming a profile, an application first reads its current display name to confirm it is editing the correct one. This operation returns the profile's existing name for that check.
