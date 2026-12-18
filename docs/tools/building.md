# Building the kernel

Every Wonderful Kernel repository ships its own `build.sh` and `shell.nix` that
automatically download the matching compiler, apply Wonderful's configuration
and patches, and pack a flashable AnyKernel3 zip into `dist/`.

## What you need

- A 64-bit Linux PC (x86_64), or WSL2 on Windows.
- About **15–20 GB** of free disk space and **8 GB+** of RAM.
- Either **Nix** (recommended — works on NixOS and any Linux distro without
  installing host build packages), or standard kernel build tools on Ubuntu /
  Debian.

### Host packages (if not using Nix)

```bash
sudo apt update
sudo apt install -y bc bison flex git make perl python3 curl zip unzip cpio lz4 \
  libssl-dev libelf-dev device-tree-compiler zstd
```

Or install Nix on any Linux distro:

```bash
sh <(curl -L https://nixos.org/nix/install) --daemon
```

---

## Google Pixel 9 series (`zumapro`)

```bash
git clone -b wonderful-17 https://github.com/wonderful-mobile/android_kernel_google_zumapro.git
cd android_kernel_google_zumapro

# With Nix (recommended):
nix-shell --run "./build.sh"

# Without Nix:
./build.sh
```

The first build downloads the kernel.org GCC 14.2.0 `aarch64` cross-toolchain
into `~/.cache/wonderful/` and outputs an AnyKernel3 zip in `dist/`.

| Option | Meaning |
|---|---|
| `--clean` | Wipe `out/zumapro` before building |
| `--no-ksu` | Build without KernelSU-Next / SUSFS |
| `--jobs N` | Parallel jobs (default: all CPU cores) |
| `--quiet` | Write compiler output only to `out/zumapro/build.log` |

---

## Samsung Exynos 9810 (Note 9 / S9 / S9+)

```bash
git clone -b wonderful https://github.com/wonderful-mobile/android_kernel_samsung_exynos9810.git
cd android_kernel_samsung_exynos9810

# Interactive prompt (uses Nix automatically when available):
./run.sh
```

Scripted examples:

```bash
./run.sh --device crownlte --root ksun --susfs --nomount         # Galaxy Note 9 (SM-N960F)
./run.sh --device star2lte --root ksun --susfs --nomount         # Galaxy S9+ (SM-G965F)
./run.sh --device starlte  --root ksun --susfs --nomount         # Galaxy S9 (SM-G960F)
./run.sh --device crownlte --region kor --root ksun --susfs      # Korean SM-N960N
./build.sh --help                                                # full option list
```

| Option | Meaning |
|---|---|
| `-d, --device crownlte\|star2lte\|starlte` | Target model (default: `crownlte`) |
| `--region eur\|kor` | `eur` (`F` models, default) or `kor` (`N` models) |
| `-r, --root none\|ksun\|sukisu\|bakasu` | Root manager to build in (default: `none`) |
| `-s, --susfs` | Add SUSFS (requires `ksun`, `sukisu` or `bakasu`) |
| `--nomount` | Build in NoMount v2.3.1 |
| `--undervolt LIST` | Boot-time voltage margins in µV, e.g. `big=-12500,lit=-12500` |
| `--experimental[=LIST]` | Opt-in patches (`touch`, `gpu`, `mif`, `boost`, `wifi`, `kswapd`, `inline`, `carveout`, `relr`) |
| `--lto default\|thin\|full` | Override link-time optimization |
| `--clean` | Delete the device's build directory before building |

---

## Samsung Galaxy A23 5G (`a23xq`)

```bash
git clone https://github.com/wonderful-mobile/android_kernel_samsung_a23xq.git
cd android_kernel_samsung_a23xq

# Interactive prompt (uses Nix automatically when available):
./run.sh
```

Scripted examples:

```bash
./run.sh --root ksun                # KernelSU-Next
./run.sh --root bakasu --susfs      # BakaSU with SUSFS
./run.sh --root sukisu --susfs      # SukiSU with SUSFS
./run.sh --clean                    # Vanilla, from scratch
./build.sh --help                   # every option
```

| Option | Meaning |
|---|---|
| `--root none\|ksun\|sukisu\|bakasu` | Root manager to build in (default: `none`) |
| `--susfs` | Add SUSFS |
| `--jobs N` | Parallel jobs (default: all CPU cores) |
| `--lto none\|thin\|full` | Override link-time optimization |
| `--clean` | Delete `out/` first |
| `--no-zip` | Only build the kernel Image |

Root drivers on Samsung targets are pinned to tested commits (`KSUN_REF`,
`SUKISU_REF`, `BAKASU_REF` in `build.sh`). Temporary patches and root drivers
are removed after the build finishes so `git status` stays clean. If a build is
interrupted, run `./build.sh --cleanup`.

## Troubleshooting

| Problem | Fix |
|---|---|
| `missing 'bc'` (or another tool) | Install the host packages above, or run via Nix (`shell.nix`). |
| `on NixOS, run this from the Nix shell` | Use `./run.sh`, or `nix-shell --run './build.sh ...'`. |
| `... does not apply cleanly` | The kernel changed under a patch. Report it, or see [Porting](porting.md). |
| Build fails after `git pull` | Re-run with `--clean`. |
