---
plane: PowerBI
spotultra_id: "5"
operation_id: Users_RefreshUserPermissions
capability: tenant-identity/refresh-user-permissions/refresh
method: POST
path: /v1.0/myorg/RefreshUserPermissions
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 5 — Users_RefreshUserPermissions

## 1. Making a just-granted permission take effect immediately

A service principal was just added with access to a workspace, and the automation that depends on that access is about to run. Calling this operation and waiting the recommended two minutes ensures the new permission is fully recognized before the dependent calls are made, avoiding a race between the grant and its use.

## 2. Recovering from permission-propagation errors in an automated pipeline

An automated pipeline occasionally fails right after a sharing step with permission-denied errors, because the permission change hadn't finished propagating. Adding a call to refresh user permissions, followed by the required wait, before the next step removes that race condition.

## 3. Preparing for a batch of API calls after an access change

Before running a batch of Power BI API calls against a workspace or item whose access was recently modified, a caller wants to make sure their permission state is current. Calling this operation first, then waiting the required two minutes, ensures the rest of the batch sees the updated permissions from the start.
