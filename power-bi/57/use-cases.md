---
plane: PowerBI
spotultra_id: "57"
operation_id: Users_GetUserArtifactAccessAsAdmin
capability: user-access/user-access/list-artifact-access
method: GET
path: /v1.0/myorg/admin/users/{userId}/artifactAccess
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 57 — Users_GetUserArtifactAccessAsAdmin

## 1. Checking a departing employee's Power BI footprint

Before removing a departing employee's account, a Fabric administrator wants to see exactly which reports, dashboards, and other Power BI items that person can currently reach, tenant-wide. This operation returns that full list along with the access right held on each item.

## 2. Narrowing an access review to dataflows and dashboards

A reviewer investigating a specific concern only cares about a user's access to dataflows and dashboards, not every Power BI item type. Filtering the results with the `artifactTypes` parameter returns just those item types.

## 3. Investigating a guest user's access across the tenant

A security team wants to understand what an external guest account can access within the organization's Power BI content. Looking up the guest user by their UPN through this admin operation surfaces every Power BI item they have access to, regardless of which workspace it lives in.
