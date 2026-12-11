The new role: `{"role":"<role>"}`.

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"update_workspace_role","arguments":{"WorkspaceId":"<workspace id>","RoleAssignmentId":"<role assignment id>","Details":{"role":"Member"}}}
```

- `role` (required): `Admin`, `Member`, `Contributor` or `Viewer`.
- The principal cannot be changed here: delete the assignment and add a new one.

Error: `role` missing or not one of the four → gateway `arguments_invalid` (`rule: required` or `enum`) at `/Details/role`; nothing was sent.
