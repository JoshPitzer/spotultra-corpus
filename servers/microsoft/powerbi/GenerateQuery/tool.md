Writes a DAX query from a plain-language question using Copilot. It does not run it: run the result with `ExecuteQuery`.

Needs the model on a paid capacity (worked on F2); on a trial capacity every call is refused (see below), so write the DAX yourself from `GetSemanticModelSchema` and run it with `ExecuteQuery`.

```json
{"mode":"call","server_id":"microsoft/powerbi","tool":"GenerateQuery","arguments":{"artifactId":"<semantic model id>","userInput":"Total amount by region","schemaSelection":{"tables":[{"name":"Sales","columns":["Region"],"measures":["Total Amount"]}]}}}
```

## Parameters

Required: `artifactId`, `userInput`.

| Parameter | Use it when | Example |
|---|---|---|
| `artifactId` | Always: the semantic model, or a report on it. | `"<semantic model id>"` |
| `userInput` | Always: the question. | `"Total amount by region"` |
| `schemaSelection` | You know which tables, columns and measures the answer needs. | `{"tables":[{"name":"Sales","columns":["Region"],"measures":["Total Amount"]}]}` |
| `chatHistory` | Building on earlier questions and the DAX generated for them. | `[{"role":"User","content":"Total by region"},{"role":"Assistant","content":"EVALUATE ..."}]` |
| `valueSearchResults` | The question names data values and you know their column. | `[{"value":"East","table":"Sales","column":"Region"}]` |

## Reply → next call

| Reply shows | Do |
|---|---|
| JSON text with `daxQuery` (a commented `EVALUATE …` query) and `semanticModel` (`ArtifactId`, `Name`, `Url`) | Run `daxQuery` with `ExecuteQuery` on the same `artifactId`. |
| `upstream_protocol_error`, `error-code: AI_Scenarios_SkuNotSupported` (message `Power BI couldn't process that request right now. Please try again in a moment.`) | Not temporary: the capacity does not support Copilot. Do not retry; write the DAX yourself and use `ExecuteQuery`. |
| `arguments_invalid` | Nothing was sent: fix the `path` named in `violations`. |
