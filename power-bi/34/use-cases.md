---
plane: PowerBI
spotultra_id: "34"
operation_id: Datasets_GetDatasetsInGroupAsAdmin
capability: tenant-inventory-audit/admin-group-contents/datasets
method: GET
path: /v1.0/myorg/admin/groups/{groupId}/datasets
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 34 — Datasets_GetDatasetsInGroupAsAdmin

## 1. Auditing a workspace's dataset inventory

A tenant administrator needs a complete list of datasets in a particular workspace ahead of a governance review, without joining or being granted access to that workspace. This operation returns each dataset's ID, name, and configuration details directly.

## 2. Checking gateway and identity requirements before a migration

Before migrating a workspace to a new capacity, an administrator needs to know which of its datasets require an on-premises data gateway or an effective identity. This operation surfaces `isOnPremGatewayRequired` and `isEffectiveIdentityRequired` for every dataset in the workspace.

## 3. Verifying encryption status across a workspace's datasets

As part of a security review, an administrator needs to confirm the encryption status of datasets in a sensitive workspace. By expanding encryption information inline, this operation returns each dataset's encryption status without a separate lookup per dataset.
