The new workspace's name.

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"create_workspace","arguments":{"displayName":"Sales Analytics"}}
```

- Up to 256 characters.
- Must not match an existing workspace name: renaming a workspace to a taken name gave `errorCode: WorkspaceNameAlreadyExists`.
