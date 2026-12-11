Fetches the next page: the `continuationToken` of the previous reply.

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"list_workspaces","arguments":{"ContinuationToken":"<continuationToken>"}}
```

- Send it only when a reply contained `continuationToken`; with 76 workspaces none was returned.
- An invalid token is ignored: the first page comes back, with no error.
