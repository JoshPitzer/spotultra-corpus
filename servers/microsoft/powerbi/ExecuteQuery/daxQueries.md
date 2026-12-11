The DAX queries to run: 1 to 4 strings, each a complete query (`EVALUATE`, optionally after `DEFINE`).

```json
{"mode":"call","server_id":"microsoft/powerbi","tool":"ExecuteQuery","arguments":{"artifactId":"<semantic model id>","daxQueries":["EVALUATE Sales"]}}
{"mode":"call","server_id":"microsoft/powerbi","tool":"ExecuteQuery","arguments":{"artifactId":"<semantic model id>","daxQueries":["EVALUATE VALUES(Sales[Region])","EVALUATE ROW(\"Total\", [Total Amount])"]}}
{"mode":"call","server_id":"microsoft/powerbi","tool":"ExecuteQuery","arguments":{"artifactId":"<semantic model id>","daxQueries":["DEFINE MEASURE Sales[Double] = [Total Amount] * 2 EVALUATE ROW(\"Double\", [Double])"]}}
```

- Each string runs on its own and gets its own reply item, in order. A failing query does not stop the others.
- One string may hold several `EVALUATE` statements: each returns its own table in that item.
- `DEFINE MEASURE` / `VAR` work; they last for that query only.

Errors:
- `[]`: `daxQueries must be provided and contain at least one query.`
- 5 or more: `Maximum of 4 DAX queries allowed per call, but 5 were provided.`
