---
plane: PowerBI
spotultra_id: "44"
operation_id: InformationProtection_SetLabelsAsAdmin
capability: information-protection/sensitivity-labels/set
method: POST
path: /v1.0/myorg/admin/informationprotection/setLabels
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 44 — InformationProtection_SetLabelsAsAdmin

## Operation

POST `/v1.0/myorg/admin/informationprotection/setLabels` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation assigns a sensitivity label to Power BI items — reports, dashboards, datasets, and dataflows — by item ID, in a single bulk request. The caller names one label ID and lists the items it should be applied to; every listed item receives that same label.

To succeed, the label being assigned must be included in the label policy of the admin user, or of the delegated user if one is provided. The assignment can be recorded as either a standard, automated-process assignment or a privileged, manually-set assignment, and it can optionally be attributed to a delegated user within the organization rather than the calling admin.

## What it returns or changes

The request applies the given sensitivity label to every item listed across the four item-type lists (dashboards, reports, datasets, dataflows). Notable optional parameters: `assignmentMethod` controls whether the change is recorded as automated (Standard, the default) or manual (Priviledged); `delegatedUser` lets the admin apply the label on behalf of another user, who is then recorded as the label's issuer instead of the admin.

The response mirrors the request's item-type lists, returning each item's ID with a per-item status — Succeeded, Failed, FailedToGetUsageRights, InsufficientUsageRights, or NotFound.

## Who can call it and at what scope

This operation is tenant-wide, not caller-scoped: it acts on Power BI items across the tenant by ID, not only items the caller personally owns. The caller must be a Fabric administrator, and the admin user (and the delegated user, if provided) must have sufficient usage rights to set the label. The required delegated scope is Tenant.ReadWrite.All.

## Limitations

Maximum 25 requests per hour. Each request can update up to 2,000 Power BI items.
