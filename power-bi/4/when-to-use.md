---
plane: PowerBI
spotultra_id: "4"
operation_id: EmbedToken_GenerateToken
capability: semantic-models/dataset-tokens/generate-token-multi
method: POST
path: /v1.0/myorg/GenerateToken
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 4 — EmbedToken_GenerateToken

## Use this when

- You're embedding more than one report, dataset, or workspace target in the same customer-facing view and want a single token that covers all of them.
- You need one embed token to cover a report and a dataset that aren't directly related to each other, binding them together only at embedding time.
- You want to grant row-level security identities across multiple datasets or paginated reports in a single token request.
- You're embedding a paginated report that draws on a Power BI dataset and need both covered by one token.
- You need to let an embedded report be saved into one of a specific set of target workspaces.
- You want to shorten a token's expiration below its default lifetime for a tighter-security embedding scenario.
