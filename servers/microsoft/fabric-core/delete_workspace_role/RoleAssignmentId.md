The assignment to remove: `list_workspace_roles` `value[].id`, which equals the principal's object ID. Check its `principal.displayName` and `userDetails.userPrincipalName` there before deleting.

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"delete_workspace_role","arguments":{"WorkspaceId":"<workspace id>","RoleAssignmentId":"<role assignment id>"}}
```

Error `errorCode: PrincipalWithoutWorkspaceRolePermissions`, "The provided principal has no role assigned in the workspace": no such assignment (already removed or wrong ID).
