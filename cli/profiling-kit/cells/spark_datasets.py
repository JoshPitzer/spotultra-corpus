class SparkDatasets(SparkPaths):
    def datasets(self, path, rules, aliases=None):
        separator = settings()["layout"]["separator"]
        root = self.resolve(path).rstrip(separator)
        hidden = tuple(spark_rules()["hidden_prefixes"])
        formats = rules["formats"]
        extension = settings()["extension_separator"]

        def file_format(name):
            stem, dot, suffix = name.rpartition(extension)
            return formats.get(suffix.lower()) if stem and dot else None

        items, kinds_by_item, folders = {}, {}, {}
        pending = [("", root, None)]
        while pending:
            relative, folder, partition_root = pending.pop()
            entries = self.fs.ls(folder)
            if any(entry.isDir and entry.name.rstrip(separator) == rules["delta_marker"] for entry in entries):
                items[relative] = (folder, rules["delta_format"])
                continue
            owner, base = partition_root or (relative, folder)
            for entry in entries:
                name = entry.name.rstrip(separator)
                if name.startswith(hidden):
                    continue
                child = separator.join((relative, name)) if relative else name
                if entry.isDir:
                    key, equals, value = name.partition("=")
                    partition = (owner, base) if key and equals and value else None
                    pending.append((child, entry.path.rstrip(separator), partition))
                    continue
                fmt = file_format(name)
                if not fmt:
                    continue
                if folder == root:
                    items[child] = (entry.path, fmt)
                    continue
                kinds_by_item.setdefault(owner, set()).add(fmt)
                folders.setdefault(owner, set()).add(folder)
                items[owner] = (base, None)
                if partition_root:
                    self.partition_roots.add(base)

        ordered = sorted(items, key=lambda item: item + separator if item else "")
        root_name = root.rsplit(separator, 1)[-1]
        names = {item: item or ("." if root_name in items else root_name) for item in ordered}
        reserved = {safe_name(name.casefold()) for name in names.values()}
        found = []
        for index, item in enumerate(ordered):
            base, fmt = items[item]
            name = names[item]
            self.scoped_files.pop(base, None)
            if fmt is not None:
                found.append((name, base, fmt))
                continue
            prefix = item + separator if item else ""
            nested = index + 1 < len(ordered) and ordered[index + 1].startswith(prefix)
            if not nested and len(kinds_by_item[item]) == 1:
                found.append((name, base, next(iter(kinds_by_item[item]))))
                continue
            groups = {}
            for folder in folders[item]:
                for entry in self.fs.ls(folder):
                    if not entry.isDir and not entry.name.startswith(hidden) and (kind := file_format(entry.name)):
                        groups.setdefault(kind, []).append((entry.path, entry.size))
            self.scoped_files[base] = groups
            kinds = sorted(groups, key=lambda kind: (-len(groups[kind]), kind))
            for kind in kinds:
                groups[kind].sort()
                label = name
                if len(kinds) > 1:
                    label = self.format_item(name, kind, reserved)
                    if aliases is not None and kind == kinds[0]:
                        aliases[name] = label
                found.append((label, base, kind))
        return found

    def format_item(self, name, kind, reserved):
        rules = spark_rules()
        base = rules["format_item"].format(item=name, format=kind)
        label, number = base, 1
        while safe_name(label.casefold()) in reserved:
            number += 1
            label = rules["numbered_item"].format(base=base, number=number)
        reserved.add(safe_name(label.casefold()))
        return label
