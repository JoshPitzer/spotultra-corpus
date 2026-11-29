---
plane: PowerBI
spotultra_id: "43"
operation_id: InformationProtection_RemoveLabelsAsAdmin
capability: information-protection/sensitivity-labels/remove
method: POST
path: /v1.0/myorg/admin/informationprotection/removeLabels
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 43 — InformationProtection_RemoveLabelsAsAdmin

## 1. Clearing a mistaken bulk label assignment

An automated process accidentally applied a sensitivity label to a batch of reports and dashboards that should never have been labeled. An administrator collects the affected item IDs and issues a single request to strip the label from every one of them, rather than opening each item individually.

## 2. Retiring an old sensitivity label before reclassification

A tenant is migrating to a new sensitivity label taxonomy. Before the new labels can be applied, the old labels need to be cleared from a large set of Power BI datasets and dataflows. An admin removes the outdated labels from every affected item in one bulk call, then reapplies the new scheme separately.

## 3. Responding to an information-protection audit finding

A compliance review finds that certain dashboards carry a sensitivity label that no longer reflects their actual content classification. A Fabric administrator with sufficient usage rights removes the label from the flagged dashboards and reports so they can be reclassified correctly.
