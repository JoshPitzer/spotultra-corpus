Most rows returned per result table. Default 250.

```json
{"mode":"call","server_id":"microsoft/powerbi","tool":"ExecuteQuery","arguments":{"artifactId":"<semantic model id>","daxQueries":["EVALUATE Sales"],"maxRows":1000}}
```

- Cut rows are dropped without a flag: when a table returns exactly `maxRows` rows, assume there are more. Aggregate or filter in DAX (`TOPN`, `SUMMARIZECOLUMNS`) rather than paging.
- `0` or a negative value returns the columns with no rows.
- 100000 was accepted.
