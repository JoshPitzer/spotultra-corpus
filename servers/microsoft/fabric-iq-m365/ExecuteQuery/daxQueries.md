The DAX queries, 1–4. Each runs on its own and returns its own reply entry.

```json
{"mode":"call","server_id":"microsoft/fabric-iq-m365","tool":"ExecuteQuery","arguments":{"artifactId":"<semantic model id>","daxQueries":["EVALUATE SUMMARIZECOLUMNS('Sales'[Region], \"Total\", [Total Amount])"]}}
{"mode":"call","server_id":"microsoft/fabric-iq-m365","tool":"ExecuteQuery","arguments":{"artifactId":"<semantic model id>","daxQueries":["DEFINE MEASURE 'Sales'[Double] = [Total Amount] * 2 EVALUATE ROW(\"Double\", [Double])"]}}
{"mode":"call","server_id":"microsoft/fabric-iq-m365","tool":"ExecuteQuery","arguments":{"artifactId":"<semantic model id>","daxQueries":["EVALUATE ROW(\"Total\", [Total Amount])","EVALUATE 'Sales'"]}}
```

- `DEFINE MEASURE` works for that query only; the model is not changed.
- One query may hold several `EVALUATE` statements: each gives its own table in `tables[]`.
- A failing query does not stop the others. Its entry is text: "Query 1 error: DAX query syntax error: DAX query execution failed: Query (1, 10) Cannot find table 'NoTable'."
- Error `InvalidArgument`: "Maximum of 4 DAX queries allowed per call, but 5 were provided."
- Error `InvalidArgument`: "daxQueries must be provided and contain at least one query."
