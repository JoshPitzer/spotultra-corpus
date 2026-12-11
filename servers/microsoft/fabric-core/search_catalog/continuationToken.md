Fetches the next page: the `continuationToken` of the previous reply. The token carries the original search, filter and page size.

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"search_catalog","arguments":{"search":"","continuationToken":"<continuationToken>"}}
```

- Send `search: ""` and no `filter`.

Error `errorCode: ConflictingFilterParameters`, "Filter, search, and highlight values cannot be specified in both the continuation token and the request.": `search` was not empty or `filter` was sent.
