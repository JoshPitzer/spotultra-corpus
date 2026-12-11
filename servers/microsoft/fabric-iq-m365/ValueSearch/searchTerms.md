The values to look up, 1–20, as the person wrote them.

```json
{"mode":"call","server_id":"microsoft/fabric-iq-m365","tool":"ValueSearch","arguments":{"artifactId":"<semantic model id>","searchTerms":["east"],"scope":[{"tableName":"Sales"}]}}
{"mode":"call","server_id":"microsoft/fabric-iq-m365","tool":"ValueSearch","arguments":{"artifactId":"<semantic model id>","searchTerms":["WEST","Nort"],"scope":[{"columnNames":["Region"]}]}}
```

- Case does not matter; partial words match with a lower `Score` (`Nort` → `North` 0.95).
- Reply keys are the terms in lowercase: `Results.west`.
- Each term gets its own list, empty when nothing matches.
- Error `InvalidArgument` "Tool invoked with invalid arguments.": the list is empty or has more than 20 terms.
