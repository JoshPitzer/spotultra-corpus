---
plane: Fabric
spotultra_id: "356"
operation_id: OneLakeDataAccessSecurity_CreateOrUpdateDataAccessRoles
capability: user-access/item-data-access-roles/create-or-update
method: PUT
path: /v1/workspaces/{workspaceId}/items/{itemId}/dataAccessRoles
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 356 — OneLakeDataAccessSecurity_CreateOrUpdateDataAccessRoles

## 1. Rolling out a redesigned security model for a lakehouse

A data platform team has redesigned which teams and groups should see which tables in a lakehouse and wants to apply the entire new role structure at once, so the item ends up with exactly the roles in the new design and none of the old ones.

## 2. Syncing roles from a CI/CD pipeline

A team manages its OneLake data access roles as configuration checked into source control and wants a deployment pipeline to push the full, current definition to the item on every deploy, with any roles removed from the configuration file also removed from the item.

## 3. Validating a bulk role change before applying it

An administrator wants to check what would happen if a proposed full set of roles were applied to an item — including which existing roles would be removed — without actually changing anything yet. Calling with `dryRun=true` lets the administrator confirm the outcome before committing to the real update.
