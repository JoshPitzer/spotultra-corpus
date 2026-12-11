Most rows returned per query; default 250.

```json
{"mode":"call","server_id":"microsoft/fabric-iq-m365","tool":"ExecuteQuery","arguments":{"artifactId":"<semantic model id>","daxQueries":["EVALUATE 'Sales'"],"maxRows":1000}}
```

- Rows past it are dropped without a count or flag: when a reply has exactly `maxRows` rows, assume more exist.
- `100000` returned a full 1,200-row result; no upper limit was reached in tests.
- `0` returns the columns with no rows.
- For big results prefer aggregation or `TOPN` in the DAX.
