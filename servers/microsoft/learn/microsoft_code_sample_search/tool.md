Finds code snippets in Microsoft documentation (10 per call in tests), each with a description and the page it comes from. Use it when writing code for a Microsoft SDK, API, CLI or query language; for explanations use `microsoft_docs_search`.

```json
{"mode":"call","server_id":"microsoft/learn","tool":"microsoft_code_sample_search","arguments":{"query":"semantic link read_table Fabric notebook","language":"python"}}
```

## Parameters

Required: `query`.

| Parameter | Use it when | Example |
|---|---|---|
| `query` | Always: the task, SDK, class or method. | `"BlobServiceClient upload blob"` |
| `language` | You need one language. | `"python"` |

## Reply → next call

| Reply shows | Do |
|---|---|
| `structuredContent.results[]`: `description`, `codeSnippet`, `link`, `language` | Adapt `codeSnippet`; read its context with `microsoft_docs_fetch` on `link`. |
| `An error occurred invoking 'microsoft_code_sample_search'.` | `query` was empty: send words. |
