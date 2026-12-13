Fetches the next page: the `continuationToken` of the previous reply.

```json
{"server_id":"microsoft/fabric-core","tool":"list_capacities","arguments":{"ContinuationToken":"<continuationToken>"}}
```

- Send it only when a reply contained `continuationToken`.
- An invalid token is ignored: the first page comes back, with no error.
