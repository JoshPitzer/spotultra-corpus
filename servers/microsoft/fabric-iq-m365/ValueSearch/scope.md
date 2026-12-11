The tables and columns to search. Pass it on every call.

```json
{"mode":"call","server_id":"microsoft/fabric-iq-m365","tool":"ValueSearch","arguments":{"artifactId":"<semantic model id>","searchTerms":["east"],"scope":[{"tableName":"Sales"}]}}
{"mode":"call","server_id":"microsoft/fabric-iq-m365","tool":"ValueSearch","arguments":{"artifactId":"<semantic model id>","searchTerms":["east"],"scope":[{"columnNames":["Region"]}]}}
{"mode":"call","server_id":"microsoft/fabric-iq-m365","tool":"ValueSearch","arguments":{"artifactId":"<semantic model id>","searchTerms":["east"],"scope":[{"tableName":"Sales","columnNames":["Region"]},{"tableName":"Customer"}]}}
```

- Each entry: `tableName` alone searches all its columns; `columnNames` alone searches those columns in every table; both search those columns in that table.
- Several entries are searched together.
- Names come from `GetSemanticModelSchema`. An unknown table or column gives empty lists, not an error.
- Error `InvalidArgument` "Tool invoked with invalid arguments.": an entry with neither field (`{}`).
