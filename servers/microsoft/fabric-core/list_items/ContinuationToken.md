Fetches the next page: the `continuationToken` of the previous reply.

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"list_items","arguments":{"WorkspaceId":"<workspace id>","ContinuationToken":"<continuationToken>"}}
```

- Send it only when a reply contained `continuationToken`, with the same other arguments.

Error `errorCode: InvalidContinuationToken`: the token is not one this list returned.
