# Fabric long-running operations

An initiating operation declares `fabric_core_lro` in its 202 response lifecycle. MCP resolves this kind to two live GET contracts on the same host. Each declares its own `lifecycle_tracking` object. Both use the same UUID path parameter. Polling, resume by ID and CLI deployment recovery use this pair.

- [Fabric 91](../../fabric/91/operation-contract/operation-contract.json) declares `role` as `status`. It owns the operation ID header, state path and state groups.
- [Fabric 92](../../fabric/92/operation-contract/operation-contract.json) declares `role` as `result`. It owns the transient result statuses and result status aliases.

Both roles declare `kind` as `fabric_core_lro`. The operation updater copies each declaration from `x-spotultra-lifecycle-tracking` on the corresponding GET in the [authoring spec](../../tools/sources/authoring/operations/actions/operation.json). Keep the shared rules on these reads. Each initiating operation owns only its response lifecycle and optional `result_status`.

| Field | Meaning |
| --- | --- |
| `operation_id_header` | The response header containing the tracking ID. MCP also checks the Location header when supplied and sends the poll to the original service origin. |
| `state_path` | Required member of the status response. Its enum supplies the state vocabulary. |
| `pending_values`, `succeeded_values`, `failed_values` | Disjoint groups covering the declared states. An unrecognized response cannot establish success. |
| `transient_result_statuses` | HTTP statuses that leave the result pending after the operation itself has succeeded. |
| `result_status_aliases` | Maps the result read’s observed HTTP status to a producer’s result schema only when the producer declares that schema. |

The status contract is `fabric/91`, whose `status` member uses enum 150. The result contract is `fabric/92`. A result read answered with 200 can carry the body described by a create operation’s 201 variant. MCP reports the observed 200 and the selected 201 separately. A producer with no `result_status` finishes on a successful status read.

The corpus retains the state grouping, transient result responses and result mapping previously shipped in the executor. See the evidence for [Get Operation State](../../fabric/91/evidence.md) and [Get Operation Result](../../fabric/92/evidence.md). The executor controls waiting, cancellation, retry scheduling and trusted origins.

Run `node tools/job-tracking/cli.mjs check` after editing either read, the status enum or a producer. The check requires one live owner per role, compares both contracts to their source annotations and verifies the state groups and result mappings. MCP validates the pair at catalog load and includes both contract digests in the lifecycle digest used by plans.
