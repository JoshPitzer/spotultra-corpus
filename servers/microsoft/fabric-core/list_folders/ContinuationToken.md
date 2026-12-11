Fetches the next page: the `continuationToken` of the previous reply.

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"list_folders","arguments":{"WorkspaceId":"<workspace id>","ContinuationToken":"<continuationToken>"}}
```

- Send it only when a reply contained `continuationToken`, with the same other arguments.
- An invalid token gave no error (`value: []` in an empty workspace).
