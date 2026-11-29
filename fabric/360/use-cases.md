---
plane: Fabric
spotultra_id: "360"
operation_id: ExternalDataSharesProvider_CreateExternalDataShare
capability: external-data-shares/external-data-shares/create
method: POST
path: /v1/workspaces/{workspaceId}/items/{itemId}/externalDataShares
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 360 — ExternalDataSharesProvider_CreateExternalDataShare

## 1. Sharing a folder with an external partner

A Lakehouse owner needs to give a partner organization's analyst access to a specific sales folder without adding them to the workspace. Creating an external data share for the "Files/Sales" path, with the analyst's email as the recipient, sends an invitation the analyst can accept from their own tenant.

## 2. Enabling a partner's automated pipeline

A partner organization wants their service principal to programmatically read a specific table on a recurring basis. Creating an external data share for the "Tables/MySchema" path, with the partner's service principal ID and tenant ID as the recipient, lets that service principal access the data once it accepts.

## 3. Sharing multiple locations at once

A data owner needs to give one external recipient access to several unrelated folders in the same item — for example, two different subfolders under Files. Creating a single external data share with multiple paths and one recipient grants access to all of them through one invitation instead of several.
