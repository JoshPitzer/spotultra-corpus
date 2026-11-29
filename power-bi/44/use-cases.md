---
plane: PowerBI
spotultra_id: "44"
operation_id: InformationProtection_SetLabelsAsAdmin
capability: information-protection/sensitivity-labels/set
method: POST
path: /v1.0/myorg/admin/informationprotection/setLabels
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 44 — InformationProtection_SetLabelsAsAdmin

## 1. Rolling out a new confidentiality label tenant-wide

An organization introduces a new "Confidential" sensitivity label and needs it applied to a set of Power BI reports and dashboards that were previously unlabeled. An administrator collects the item IDs and applies the label to all of them in one bulk request, avoiding a manual pass through each item.

## 2. Applying a label on behalf of a content owner

A content owner requests that their dataset carry a specific sensitivity label, but the label needs to be applied by an admin. The admin sets the label and supplies the owner as the delegated user, so the label is recorded as issued by the owner even though the admin performed the change.

## 3. Standardizing labels after a compliance review

A compliance review identifies a group of Power BI dataflows that are missing the label required by policy. A Fabric administrator with sufficient usage rights applies the correct label ID to every flagged dataflow in a single request and reviews the per-item status to confirm which succeeded.
