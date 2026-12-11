The assignment to change: `list_workspace_roles` `value[].id`, which equals the principal's object ID.

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"update_workspace_role","arguments":{"WorkspaceId":"<workspace id>","RoleAssignmentId":"<role assignment id>","Details":{"role":"Viewer"}}}
```

Error `errorCode: PrincipalWithoutWorkspaceRolePermissions`, "The provided principal has no role assigned in the workspace": no assignment with that ID; to grant one use `add_workspace_role`.
