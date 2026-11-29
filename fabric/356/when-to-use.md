---
plane: Fabric
spotultra_id: "356"
operation_id: OneLakeDataAccessSecurity_CreateOrUpdateDataAccessRoles
capability: user-access/item-data-access-roles/create-or-update
method: PUT
path: /v1/workspaces/{workspaceId}/items/{itemId}/dataAccessRoles
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 356 — OneLakeDataAccessSecurity_CreateOrUpdateDataAccessRoles

## Use this when

- A data owner wants to replace an item's entire set of OneLake data access roles in one call, for example when rolling out a completely redesigned security model.
- Someone is re-applying a full role configuration from a saved definition or a CI/CD pipeline, so the item's roles end up exactly matching that definition.
- A team wants roles that are no longer needed to be removed automatically, simply by leaving them out of the submitted set, rather than deleting each one individually.
- Someone wants to validate what a full role replacement would do, using a dry run, before actually applying the change.
- An administrator needs to add several new roles and update several existing ones on an item in a single atomic call rather than making one call per role.
- A person is synchronizing an item's data access roles to match an external source of truth for the item's security configuration.
