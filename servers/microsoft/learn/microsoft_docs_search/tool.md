Searches Microsoft Learn and other official Microsoft documentation and returns up to 10 excerpts with title and URL. Use it first for how a Microsoft product works or how to do something; read a whole page with `microsoft_docs_fetch`; find code with `microsoft_code_sample_search`.

Public documentation only: no tenant data.

```json
{"mode":"call","server_id":"microsoft/learn","tool":"microsoft_docs_search","arguments":{"query":"Power BI execute queries REST API row limit"}}
```

## Parameters

Required: none, but send `query`.

| Parameter | Use it when | Example |
|---|---|---|
| `query` | Always: the question or topic in words. | `"Fabric semantic model DAX query limits"` |

## Reply → next call

| Reply shows | Do |
|---|---|
| `structuredContent.results[]`: `title`, `content`, `contentUrl` | Answer from `content`; cite `contentUrl`. |
| An excerpt that stops short of what you need | `microsoft_docs_fetch` with its `contentUrl`. |
| `results: []` | Rephrase with product names and exact terms. |
