# Contributing

Thanks for your interest in Actora.

## Workflow

1. Fork the repository and create a topic branch.
2. Run the checks below before opening a pull request.
3. Sign off every commit with `git commit -s`.

## Checks

```bash
npm ci
npm run typecheck
npm test
npm run build
```

> **Public mirror notice.** This repository is a public mirror of a private
> monorepo; sourced files are overwritten on the next sync. Its CI is a public
> subset of the upstream gate, so a green check here does **not** guarantee the
> upstream (private) pipeline passes. npm publishing happens only upstream
> (see README → Publishing).

New or changed public methods need Vitest coverage under `test/`.

## Developer Certificate of Origin

All commits must include a `Signed-off-by` line, certifying the
Developer Certificate of Origin 1.1 (<https://developercertificate.org/>).

## License

By contributing you agree that your contributions are licensed under the
Apache License, Version 2.0. The "Actora" name and logo are not licensed — see [TRADEMARK.md](./TRADEMARK.md).
