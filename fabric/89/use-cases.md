---
plane: Fabric
spotultra_id: "89"
operation_id: ExternalDataSharesProvider_ListExternalDataShares
capability: external-data-shares/external-data-shares/list
method: GET
path: /v1/admin/items/externalDataShares
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 89 — ExternalDataSharesProvider_ListExternalDataShares

## 1. Tenant-wide external sharing audit

A Fabric administrator has been asked to confirm exactly which external parties can currently reach tenant data through external data shares, across every workspace, not just the ones the administrator happens to own. Listing external data shares at the tenant-admin scope returns every share on record — pending, active, revoked, and expired — in one enumerable view.

## 2. Pre-change safety check

Before disabling the tenant's *External data sharing* setting, an administrator wants to know whether doing so will affect anyone. Retrieving the tenant-wide list first shows how many shares are currently Active or Pending and who the recipients are, so the impact of the change is understood ahead of time.

## 3. Recurring compliance review

A security team runs a periodic review of all external data leaving the organization through Fabric. Pulling the full tenant-wide list of external data shares, including their status and creator, gives the reviewers a single source to check against their approved-sharing list without having to visit every workspace individually.
