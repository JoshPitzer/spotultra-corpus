# Item definition 12: environment

## Source

- [Environment definition](https://learn.microsoft.com/en-us/rest/api/fabric/articles/item-management/definitions/environment-definition): the parts, the members of the two YAML files and their allowed values.
- [Apache Spark runtimes in Fabric](https://learn.microsoft.com/en-us/fabric/data-engineering/runtime), which the article links to for the supported runtimes: 1.3 and 2.0.
- [Create Environment](https://learn.microsoft.com/en-us/rest/api/fabric/environment/items/create-environment) and [Update Environment Definition](https://learn.microsoft.com/en-us/rest/api/fabric/environment/items/update-environment-definition): sample requests with the same parts and no `format`.
- [Manage the environment through public APIs](https://learn.microsoft.com/en-us/fabric/data-engineering/environment-public-api): staged changes need a publish.
- [Git integration and deployment pipelines for environments](https://learn.microsoft.com/fabric/data-engineering/environment-git-and-deployment-pipeline): the same for changes from Git, the starter pool when `instance_pool_id` is removed, package versions, and the name `environment.yml`.
- [Spark compute configuration settings in Fabric environments](https://learn.microsoft.com/fabric/data-engineering/environment-manage-compute): a runtime change needs a publish, cores and memory depend on the pool's node size, and the workspace setting that lets items customize compute.
- [Manage libraries in Fabric environments](https://learn.microsoft.com/fabric/data-engineering/environment-manage-library): the custom library file types, and private feeds in the pip list.
- [Apache Spark compute in Microsoft Fabric](https://learn.microsoft.com/fabric/data-engineering/spark-compute): the node sizes, and that a starter pool has only medium nodes.

## Service behaviour

Tested on 2026-12-24 and 2026-12-25 (UTC) in a development tenant, with creates, updates and publishes of environments, and notebook runs on three of them, one of these both before and after its publish. All were on the starter pool, except one that was created with a custom pool. Tested again on 2026-12-27 (UTC) on a trial capacity, with custom pools of small, medium and large nodes and nine notebook runs, one of which got no session. Those results carry that date. Each result is what Fabric answered or stored, or what the notebook found.

### Where the service differs from Microsoft's pages, or says more

Keep these as they are when the source is read again. Change one only on a new test.

| Entry | Result |
| --- | --- |
| The publish state reads `Success` before any publish | Seen on the three environments read before a first publish |
| `instance_pool_id` can be left out | The definition article marks it as required; the Git page lets it be removed. Left out, null and an ID of all zeros each gave the starter pool, and the stored definition leaves it out. An ID of no pool was refused with `SparkSettingsInvalidInstancePool` |
| `enable_native_execution_engine` and `enabled` can be left out | The source marks both as required. Fabric stored false for each |
| `min_executors` and `max_executors` are needed only when `enabled` is true | The source marks both as required. With `enabled` true, a create without either was refused with `SparkSettingsNumExecutorNullError`. With `enabled` false, an update without both was accepted. On 2026-12-27 a create without both was too, and Fabric stored 0 for each. That file was accepted again as it was read back, on an update and on a create, and the same file with one other setting changed was stored and published |
| With `enabled` false or left out, the limits are ignored and a session is set to the pool's maximum number of executors | Not in the source. On 2026-12-27 the Spark settings of the sessions had that number as the executor count and as both limits: 9 on the starter pool, once with limits of 0 stored and once with 1 and 2; and 2 on a custom pool whose own maximum is 2, once with `enabled` false and no limits and once with `enabled` left out and limits of 1 and 1, where Fabric stored false. On the custom pool both executors were seen running; on the starter pool three of the nine were in each session, when the notebook stopped looking. With `enabled` false, limits of 2 and 1, and of 1 and 50, were each accepted and stored; neither was published |
| With `enabled` false, the pool's executors must fit the pool with the driver | The Spark compute page says that a pool of a single node gives the driver and the executor half of it each. On 2026-12-27, on a pool of one medium node, 8 cores and 56g for both were refused with `SparkSettingsComputeExceedsPoolLimit` when `enabled` was true. With false they were accepted and published, and the notebook run then failed with `FailedToAcquireSession`, asking for 16 cores where 8 were available; that memory counts too is inferred from the refusal. 4 cores and 28g for both were accepted with `enabled` true, and with false the notebook ran with one executor |
| `min_executors` may equal `max_executors` | The source says it must be lower. 1 and 1 was accepted; 2 and 1 was refused with `SparkSettingsInvalidNumberExecutors`, and 0 with `SparkSettingsNumExecutorNullError` |
| `max_executors` is limited by the pool's total | The source compares it with the pool's node count. Fabric adds the driver to all executors and compares cores and memory with the pool's total, which was 80 cores and 560 GB here. 9 executors of 8 cores were accepted and 10 refused; 19 of 4 cores were accepted and 20 refused. The code was `SparkSettingsComputeExceedsPoolLimit` |
| The pool's node size limits the cores and memory of the driver and of the executor | Not in the definition article. The Spark compute page gives the node sizes, and medium for the starter pool. There 16 cores and 112g were each refused for the driver and for the executor. On 2026-12-27, on large nodes, 16 cores and 112g were accepted for both; 32 cores and 224g were each refused for both, and 64 cores and 400g for the driver. On small nodes 4 cores and 28g were accepted for both; 8 cores and 56g were each refused for both. Each error names the pool's upper limit |
| The settings hold although the workspace does not let items customize compute, for a workspace admin and a run started through the API | The Spark compute settings page says that all jobs then use the workspace's default pool. On 2026-12-27, with that setting off, a create and an update were accepted and stored as sent, and the created environment was published with its settings. Two notebooks ran on the custom pool with the cores, memory, executors, native engine, runtime and Spark property of their environments: one published before the setting was turned off, and one created and published after. They started about 2 and 8 minutes after the change. The caller was a workspace admin, and the runs were jobs started through the API |
| `runtime_version` is 1.2, 1.3 or 2.0 | The runtimes page gives 1.3 and 2.0. Fabric named these three when it refused another. A notebook ran on each: 1.2 gave Spark 3.4, 1.3 Spark 3.5 and 2.0 Spark 4.1 |
| `pip` is an element of `dependencies` | The source lists it beside `dependencies`, and its example puts it inside. Beside it, the update succeeded and the pip packages were dropped |
| A version may be a range or left out, for conda and pip | The definition article gives only `==`; the Git page allows all three. Each was published, and the publish log shows the package installed. A notebook imported the two conda packages. The library lists show the range wrongly, as part of the name |
| An update removes libraries left out and keeps settings left out | The source says that an update overrides the definition. An update with only the settings removed the staged public and custom libraries, and one with only a library kept the staged settings. Seen on environments published before and never published. After the next publish the published public libraries were only those of the update, and the published settings were unchanged |
| No `format` | The source's example gives it as the text `null`. Fabric refused that on an update, and `JSON` on a create and on an update, with `InvalidDefinitionFormat`. Every other request left it out |

### Accepted without an error and without the effect meant

- `Setting/SparkCompute.yml`, the spelling in the article's text: on create Fabric stored the default settings and kept the file apart; on update the stored settings did not change. `Setting/Sparkcompute.yml` works.
- `environment.yaml`: its library was staged, although the Git page says the name must be `environment.yml`. The entry keeps the documented name.
- A `.txt` file in `Libraries/CustomLibraries/`: it was kept outside the libraries.
- A file without `dependencies`, `dependencies` as an object, and `pip` as text: no library was staged.
- An unknown member in the settings.
- A pip version that does not exist: the update was accepted and the publish failed with `EnvironmentPublishFailed`. The cause is only in the publish log.

### Confirmed as the source states it

| Entry | Result |
| --- | --- |
| Takes effect only after a publish | After a create, the published settings were still the defaults and no library was published. A notebook ran on the default runtime with none of the libraries. After the publish it ran on the runtime sent, with the Spark property and every library. Two later updates left the published settings and libraries as they were |
| `enable_native_execution_engine`, cores, memory and `max_executors` | A notebook session on runtime 2.0 showed the native engine on, 4 cores with 28g for the driver and 4 cores with 56g for the executor, and at most 2 executors, as published. On runtime 1.2 the session also showed the 2 executors published. On 1.3 it showed 199, although 2 was published. On 2026-12-27 a session on 1.3 with a custom pool showed the 2 published |
| `instance_pool_id` takes a custom pool | An environment was created with the ID of a pool of the capacity that the workspace lists, with large nodes, 16 cores and 112g for driver and executor, and `enabled` false. Fabric stored all of it. On 2026-12-27 one with a workspace pool of large nodes, 16 cores and 112g for both, 1 to 2 executors and runtime 2.0 was published. A notebook session on it named that pool, had a driver and two executors on nodes of 16 cores, and showed the cores, memory, limits, native engine and Spark property as published |
| Each part can be left out | Creates with no definition, with only the settings and with only the public libraries succeeded. Settings left out took the defaults |
| Custom libraries | A `.py`, a `.whl`, a `.jar` and a `.tar.gz` R package were each found by the notebook after the publish. A `.py` name with a space was staged |
| Endings of custom libraries in capitals | On 2026-12-28, one environment for each, attached to a notebook on Spark, one run each. From a `.JAR` the class was called in Python and in Scala. A `.PY` and a `.WHL` were published and listed as libraries, and the import then failed with `ModuleNotFoundError`. With a `.TAR.GZ` the publish failed. The same four files with small letters all worked. So the pattern takes capitals for `jar` only. A mixture such as `.Jar` was not tried |
| Public libraries | A conda and a pip package pinned with `==` were imported by the notebook |
| Cores, memory, `dynamic_executor_allocation` and `runtime_version` are required | A complete file without any one of them was refused: with a code that names the setting, or for `dynamic_executor_allocation` only with the general `UpdateArtifactFailure` |
| The values of cores and memory | 12 cores and 30g, sent for driver and executor together, were refused for the driver with the lists the source gives |
| Cores and memory go in any combination | Within the starter pool, 4 and 8 cores were each accepted with 28g and 56g, and driver and executor may differ |
| `spark_conf` is an object | A list was refused. A bare boolean and quoted text were each stored |
| `runtime_version` as text or number | 1.3 and 2.0 were accepted with and without quotes. A bare 2 was refused |
| An update replaces all settings in the file | `spark_conf` left out was cleared, and `enable_native_execution_engine` left out went from true to false |

### Not tested

- 32 and 64 cores, 224g and 400g accepted. They need a pool of XLarge nodes and one of XXLarge nodes, on a capacity that is not a trial and is large enough: by the formula of the Spark compute page, F16 for a driver and one executor on XLarge nodes and F32 on XXLarge nodes. On 2026-12-27 a trial refused both node sizes for a custom pool with `SparkSettingsInvalidNodeSize`, naming its SKU. The values rest on the source and on the lists in Fabric's refusals. The limits of these two sizes are inferred from their cores and memory and from the limits of the smaller sizes.
- The settings under a workspace that does not let items customize compute, for a caller who is not a workspace admin. It needs a second account with the member or contributor role.
- A private feed in the pip list, given by an `--index-url` line with a connection ID. It needs a feed that holds a package no public repository has, and a cloud connection to it that code-first artifacts may use: for an Azure Artifact Feed with a token or the workspace identity, and runtime 1.3; for JFrog Artifactory with its credentials, and runtime 2.0.

## Decisions

- `.platform` is left out. No create or update needed it.
- `dependencies` is required, although Fabric accepts a file without it: such a file holds no library.
- The defaults of settings left out are not in the entry, except that of `enabled`: a client does not need the others.
- The pool's total of cores and memory is given as a rule without numbers, because the numbers belong to the pool that was tested.
- The paths and forms that are accepted without effect are not in the entry: it gives the ones that work.
- The limit of 128 MB for all parts of one request is left out: it belongs to the create and update operations, whose pages state it.
- The content of the custom libraries is the client's own and is not described.
