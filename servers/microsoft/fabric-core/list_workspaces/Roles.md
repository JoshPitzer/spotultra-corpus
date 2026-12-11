Comma-separated workspace roles; returns only workspaces where you hold one of them. Omit for all workspaces.

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"list_workspaces","arguments":{"Roles":"Admin"}}
{"mode":"call","server_id":"microsoft/fabric-core","tool":"list_workspaces","arguments":{"Roles":"Member, Contributor,Viewer"}}
```

- Values: `Admin`, `Member`, `Contributor`, `Viewer`. Case does not matter; spaces after commas are allowed.
- It filters by your own role, not by roles others hold.

Error `errorCode: InvalidInput`, `moreDetails[].message` "Workspace Role 'Owner' is invalid.": a value outside the four roles.
