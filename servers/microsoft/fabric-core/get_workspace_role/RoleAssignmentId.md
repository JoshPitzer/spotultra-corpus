The assignment's ID: `list_workspace_roles` `value[].id`. It equals the principal's ID, so a known user, group or service principal ID works directly.

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"get_workspace_role","arguments":{"WorkspaceId":"<workspace id>","RoleAssignmentId":"<principal id>"}}
```

Error unknown ID: `errorCode: EntityNotFound`, `moreDetails[].relatedResource.resourceType: Principal` (update and delete report the same case as `PrincipalWithoutWorkspaceRolePermissions`).
