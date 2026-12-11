The token from the previous reply, to get the next page.

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"onelake_list_data_access_roles","arguments":{"WorkspaceId":"<workspace id>","ItemId":"<lakehouse id>","ContinuationToken":"<continuationToken>"}}
```

- No token appeared live; an invalid token was ignored and the full list returned.
