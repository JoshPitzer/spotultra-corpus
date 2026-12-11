The text to search for in display names, descriptions and workspace names.

```json
{"mode":"call","server_id":"microsoft/fabric-core","tool":"search_catalog","arguments":{"search":"Sales"}}
{"mode":"call","server_id":"microsoft/fabric-core","tool":"search_catalog","arguments":{"search":"","filter":"Type eq 'Lakehouse'"}}
```

- Required by the schema, even with `continuationToken`: then send `""`.
- `""` returns every entry you can access, ranked.
- An exact name ranks first, but unrelated entries can follow it.
