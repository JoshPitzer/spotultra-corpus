class SparkScan(SparkDatasets):
    def hadoop(self, path):
        p = self.spark._jvm.org.apache.hadoop.fs.Path(path)
        return p, p.getFileSystem(self.spark._jsc.hadoopConfiguration())

    def list_data_files(self, path, fmt):
        rules = spark_rules()
        files = self.scoped_files.get(path, {}).get(fmt)
        if files is not None:
            return files if len(files) <= rules["max_listed_files"] else None
        p, fs = self.hadoop(path)
        it = fs.listFiles(p, True)
        out = []
        while it.hasNext():
            st = it.next()
            full = st.getPath().toString()
            rel = full[len(path) :] if full.startswith(path) else st.getPath().getName()
            if any(part.startswith(tuple(rules["hidden_prefixes"])) for part in rel.split(settings()["layout"]["separator"]) if part):
                continue
            out.append((full, st.getLen()))
            if len(out) > rules["max_listed_files"]:
                return None
        return out

    def size(self, s):
        rules = spark_rules()
        fmt, path = s["format"].lower(), self.resolve(s["path"])
        if fmt in rules["delta_formats"] and fmt not in self.scoped_files.get(path, {}):
            d = self.spark.sql(fill(rules["describe_detail"], {"path": path})).collect()[0].asDict()
            return {"bytes": d.get(rules["detail_bytes"]), "files": d.get(rules["detail_files"]), "method": rules["size_methods"]["delta"]}
        files = self.list_data_files(path, fmt)
        if files is None:
            return {"bytes": None, "files": None, "method": message("listing_over", n=rules["max_listed_files"])}
        self.listings[s["name"]] = [f for f, _ in files]
        return {"bytes": sum(n for _, n in files), "files": len(files), "method": rules["size_methods"]["listing"]}

    def reader(self, fmt, options):
        rules = spark_rules()
        if fmt not in rules["readers"]:
            raise ValueError(message("format_unsupported", format=fmt))
        merged = dict(rules["reader_defaults"].get(fmt, {}))
        merged.update(options)
        return self.spark.read.options(**merged).format(rules["readers"][fmt])

    def register(self, s, opts, plan):
        rules, frules = spark_rules(), file_rules()
        fmt, path, o = s["format"].lower(), self.resolve(s["path"]), s.get("read_options") or {}
        scoped = self.scoped_files.get(path, {}).get(fmt)
        is_delta = scoped is None and fmt in rules["delta_formats"]
        reader = self.reader(fmt, o)
        if scoped is not None or path in self.partition_roots:
            reader = reader.option("basePath", o.get("basePath", path))
        full = reader.load([file for file, _ in scoped] if scoped is not None else path)
        notes, sampled, subset, all_files = [], False, None, None
        if plan.get("file_fraction"):
            all_files = full.inputFiles() if is_delta else self.listings.get(s["name"]) or full.inputFiles()
            subset = pick_files(sorted(all_files), plan["file_fraction"])
            df = self.spark.read.parquet(*subset) if is_delta else reader.load(subset)
            sampled = True
            notes.append(message("files_read", k=len(subset), n=len(all_files)))
        else:
            df = full
        if s.get("where"):
            df, full = df.where(s["where"]), full.where(s["where"])
        if s.get("columns"):
            df = df.select(*s["columns"])
        rows_total, estimated = None, False
        if plan.get("row_fraction"):
            df = df.sample(fraction=float(plan["row_fraction"]), seed=int(s.get("seed", frules["default_seed"])))
            sampled = True
            notes.append(message("row_fraction", fraction=float(plan["row_fraction"])))
        cap, capped_at = plan.get("max_rows"), None
        if cap is not None:
            df = df.limit(int(cap))
            capped_at = int(cap)
        view = rules["view_prefix"] + s["name"]
        df = df.persist()
        self.cached.append(df)
        df.createOrReplaceTempView(view)
        if subset and fmt in frules["count_total_formats"] and not plan.get("row_fraction"):
            n_sub = df.count()
            if not capped_at or n_sub < capped_at:
                rows_total, estimated = self.estimate_rows(n_sub, subset, all_files, plan), True
        keys_view, keys_full = None, not sampled
        if plan["strategy"] == settings()["strategies"]["full"] and (sampled or capped_at):
            keys_view, keys_full = rules["keys_view_prefix"] + s["name"], True
            full.createOrReplaceTempView(keys_view)
        return {
            "view": view,
            "keys_view": keys_view,
            "keys_full": keys_full,
            "rows_total": rows_total,
            "rows_total_estimated": estimated,
            "sampled": sampled,
            "capped_at": capped_at,
            "note": join_notes(*notes),
        }

    def estimate_rows(self, n_sub, subset, all_files, plan):
        try:
            sub_bytes = 0
            for f in subset:
                p, fs = self.hadoop(f)
                sub_bytes += fs.getFileStatus(p).getLen()
            if sub_bytes and plan.get("size_bytes"):
                return int(n_sub * plan["size_bytes"] / sub_bytes)
        except Exception:
            pass
        return int(n_sub * len(all_files) / len(subset))

    def memory_bytes(self):
        rule = spark_rules()["memory"]
        per = parse_memory(self.spark.conf.get(rule["executor_memory_key"], None))
        count = next((n for n in (as_int(self.spark.conf.get(k, None)) for k in rule["executor_count_keys"]) if n), None)
        return per * count if per and count and count > 0 else None

    def columns(self, view):
        return [(f.name, f.dataType.simpleString()) for f in self.spark.table(view).schema.fields]

    def query(self, sql):
        return [r.asDict() for r in self.spark.sql(sql).collect()]

    def close(self):
        for df in self.cached:
            df.unpersist()
