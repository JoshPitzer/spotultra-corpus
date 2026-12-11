Who gets access and with which role.

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"add_workspace_role","arguments":{"WorkspaceId":"<workspace id>","Details":{"principal":{"id":"<user object id>","type":"User"},"role":"Viewer"}}}
{"mode":"call","server_id":"microsoft/fabric-core","tool":"add_workspace_role","arguments":{"WorkspaceId":"<workspace id>","Details":{"principal":{"id":"<group object id>","type":"Group"},"role":"Contributor"}}}
```

- `principal.id` (required): the Microsoft Entra object ID (GUID), not an email address. Find a user's by sign-in name with `{"mode":"call","server_id":"spotultra/api-operations","tool":"operation_call","arguments":{"id":"microsoft-graph/1","input":{"query:$filter":"userPrincipalName eq '<sign-in name>'"}}}` → `response.data.value[].id` (`microsoft-graph/2` groups, `microsoft-graph/3` service principals).
- `principal.type` (required): `User`, `Group` or `ServicePrincipal`.
- `role` (required): `Admin`, `Member`, `Contributor` or `Viewer`.
- If the principal already has a role, use `update_workspace_role` instead.

Errors:
- `errorCode: PrincipalNotFound`, "The provided principal was not found": no such object ID in the directory.
- `errorCode: InvalidInput`, "The request body is invalid or malformed": `principal.id` is not a GUID (e.g. an email address).
- Gateway `arguments_invalid`, `rule: enum` at `/Details/role` or `/Details/principal/type`; nothing was sent.
