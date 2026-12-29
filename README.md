# Wonderful Mobile Docs

[Website](https://wonderful-mobile.github.io/website/) · [Documentation](https://wonderful-mobile-docs.techtransthai.org/) · [Docs mirror](https://wonderful-mobile.github.io/docs/)

Pushes to `main` deploy to GitHub Pages via Actions and to the existing Caddy host via Woodpecker. The Pages workflow sets `SITE_URL` for the project path. Use relative page and asset links so both deployments work. The preferred URLs above are used for canonical links.

Documentation site for the Wonderful Mobile Project (Wonderful Kernel,
Wonderful Kernel Manager, and Tools and Patches).

The landing website and interactive download wizard live in their own
repository: [wonderful-mobile/website](https://github.com/wonderful-mobile/website).

## Requirements

Only `mkdocs` and `pymdown-extensions` (or `nix-shell` via [`shell.nix`](shell.nix)).

## Running locally

```bash
git clone https://github.com/wonderful-mobile/docs.git
cd docs/

# Serve locally
mkdocs serve -a 127.0.0.1:8000

# Strict production build
mkdocs build --strict
```

With Nix:

```bash
nix-shell --run "mkdocs build --strict"
```

Set `WEBSITE_URL` to override where the top header links point when previewing
alongside a local checkout of `wonderful-mobile/website` (must end with `/`).

## Adding a device

1. Add a device page under `docs/wonderful-kernel/` and list it in `mkdocs.yml`.
2. Add bootloader unlock and flashing steps to `docs/wonderful-kernel/install.md`.
3. Add the device entry in
   [wonderful-mobile/website](https://github.com/wonderful-mobile/website)
   (`pages/assets/devices.json` and `pages/wonderful-kernel.md`).

## Contributing

Open a pull request for new devices, updated flashing instructions, extra
documentation, or typo fixes.

## License

This project is licensed under CC BY-SA 4.0, see [LICENSE](LICENSE) for more information.
