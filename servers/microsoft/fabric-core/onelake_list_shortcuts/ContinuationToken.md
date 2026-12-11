The token from the previous reply, to get the next page.

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"onelake_list_shortcuts","arguments":{"WorkspaceId":"<workspace id>","ItemId":"<lakehouse id>","ContinuationToken":"<continuationToken>"}}
```

- Send the other arguments unchanged.
- No token appeared live (lists were short): paging is not verified.

Error `BadRequest`, `InvalidContinuationToken`, `Provided continuation token is not valid`.
