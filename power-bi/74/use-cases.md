---
plane: PowerBI
spotultra_id: "74"
operation_id: AvailableFeatures_GetAvailableFeatureByName
capability: tenant-settings/available-features/get
method: GET
path: /v1.0/myorg/availableFeatures(featureName='{featureName}')
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 74 — AvailableFeatures_GetAvailableFeatureByName

## 1. Checking embed trial availability with a single targeted call

An embedding application only cares about the embed trial feature and wants to check it directly by name, rather than fetching and filtering the full feature list. This operation returns just that one feature's state in a single call.

## 2. Checking embed trial token usage for one feature

An application built against Power BI Embedded wants to know how much of the embed trial's token allowance has been used, and requests the embed trial feature by name to read its `additionalInfo.Usage` value directly.

## 3. Distinguishing an admin-disabled feature from a licensing gap

A support workflow needs to tell a user whether a specific feature is unavailable because an administrator disabled it or because the user isn't licensed for it. Looking up that one feature by name returns its `extendedState`, which distinguishes `DisabledByAdmin` from `UserNotLicensed`.
