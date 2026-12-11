Returns a whole Microsoft documentation page as markdown. Use it after `microsoft_docs_search` when an excerpt is not enough: steps, prerequisites, limits, full examples.

Pages can be long (tens of KB): fetch only the pages you need.

```json
{"mode":"call","server_id":"microsoft/learn","tool":"microsoft_docs_fetch","arguments":{"url":"https://learn.microsoft.com/dax/dax-queries"}}
```

## Parameters

Required: `url`.

| Parameter | Use it when | Example |
|---|---|---|
| `url` | Always: the page's full URL. | `"https://learn.microsoft.com/dax/dax-queries"` |

## Reply → next call

| Reply shows | Do |
|---|---|
| The page in markdown | Links are relative: `/en-us/...` from `https://learn.microsoft.com`, bare names like `dax-overview` from the page's folder. |
| `The provided URL is not a valid Microsoft documentation webpage link.` | Pass a full `https://learn.microsoft.com/...` URL. |
| `The provided URL points to a page that could not be retrieved (possibly a 404 or network error).` | Find the current URL with `microsoft_docs_search`. |
