---
plane: PowerBI
spotultra_id: "43"
operation_id: InformationProtection_RemoveLabelsAsAdmin
capability: information-protection/sensitivity-labels/remove
method: POST
path: /v1.0/myorg/admin/informationprotection/removeLabels
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 43 — InformationProtection_RemoveLabelsAsAdmin

## Operation

POST `/v1.0/myorg/admin/informationprotection/removeLabels` — power-bi plane, `api.powerbi.com`.

## What it does

This operation removes sensitivity labels from Power BI items — reports, dashboards, datasets, and dataflows — by item ID, in a single bulk request. It targets items directly by ID rather than by browsing or listing them first, and it does not affect any other property of the item besides its sensitivity label.

A caller submits up to four lists in the request body — dashboards, reports, datasets, dataflows — and the service strips the sensitivity label from each item named in those lists. There is no partial-match or search behavior: only the items whose IDs are explicitly listed are affected.

## What it returns or changes

The request removes the assigned sensitivity label from every listed item. The response mirrors the request's shape: for each of the four item-type lists, it returns the item's ID along with a per-item status — Succeeded, Failed, FailedToGetUsageRights, InsufficientUsageRights, or NotFound — so a caller can see which specific items were unlabeled and which were not.

## Who can call it and at what scope

This operation is tenant-wide, not caller-scoped: it acts on Power BI items across the tenant by ID, not only items the caller personally owns. The caller must be a Fabric administrator and must have sufficient usage rights to delete the labels in question. The required delegated scope is Tenant.ReadWrite.All.

## Limitations

Maximum 25 requests per hour. Each request can update up to 2,000 Power BI items.
