The most blobs to return. Default 100.

```json
{"mode":"call","server_id":"microsoft/onelake","tool":"onelake_blob_list","arguments":{"prefix":"Files/raw/","maxResults":500},"context":{"workspaceId":"<workspace id>","itemId":"<item id>"}}
```

- The reply has no continuation token: if it returns exactly `maxResults` blobs, raise it or narrow `prefix`.
