# Building the kernel

Select your device and Linux version first. The Galaxy A23 5G has separate 5.4 and 6.1 build paths. Its 6.1 branch needs a preinstalled Android Clang toolchain and uses `wonderful/build.sh`.

## What you need

- A 64-bit Linux PC (x86_64), or WSL2 on Windows.
- About **15–20 GB** of free disk space and **8 GB+** of RAM.
- Either **Nix** (recommended: works on NixOS and any Linux distro without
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

## Galaxy A23 5G · Linux 5.4.254 Beta {: #samsung-galaxy-a23-5g-a23xq }

These commands apply to **Linux 5.4.254**. For Linux 6.1.145, use the [experimental build guide](#a23-61).

```bash
git clone -b wonderful-fourteen https://github.com/wonderful-mobile/android_kernel_samsung_a23xq.git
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

## Galaxy A23 5G · Linux 6.1.145 Experimental {: #a23-61 }

Use the [wonderful-6.1-experiment branch](https://github.com/wonderful-mobile/android_kernel_samsung_a23xq/tree/wonderful-6.1-experiment) for the Snapdragon Galaxy A23 5G (`a23xq`). Its build script lives under `wonderful/`. The 5.4 instructions and flags are different.

!!! warning "Choose the output before you build"
    An ordinary build creates a kernel-only AnyKernel3 ZIP for an already compatible 6.1 stack. It cannot switch a phone from 5.4 to 6.1. A Droidspaces build stops after compiling the kernel and modules. Neither command creates the private four-partition Smart installer.

### Prepare a Linux build environment

Use a clean, dedicated x86-64 Linux checkout. The script temporarily modifies driver files and restores them on exit. On Ubuntu or Debian, install the host tools.

```bash
sudo apt update
sudo apt install -y build-essential bc bison flex git perl python3 openssl \
  libssl-dev libelf-dev zlib1g-dev pkg-config dwarves libncurses-dev \
  zip unzip cpio lz4 device-tree-compiler zstd rsync kmod
git clone --single-branch --branch wonderful-6.1-experiment \
  https://github.com/wonderful-mobile/android_kernel_samsung_a23xq.git a23-6.1
cd a23-6.1
bash wonderful/build.sh --help
```

The script expects Android Clang **r522817** (18.0.1) in
`~/.cache/wonderful/toolchains/clang-r522817`. If it is missing, get the prebuilt toolchain from [AOSP](https://android.googlesource.com/platform/prebuilts/clang/host/linux-x86/+/refs/heads/android15-release/clang-r522817/).

```bash
export TOOLCHAIN_DIR="$HOME/.cache/wonderful/toolchains/clang-r522817"
if [ ! -x "$TOOLCHAIN_DIR/bin/clang" ]; then
  tools="$HOME/.cache/wonderful/aosp-clang-android15"
  git clone --depth=1 --filter=blob:none --sparse --branch android15-release \
    https://android.googlesource.com/platform/prebuilts/clang/host/linux-x86 "$tools"
  git -C "$tools" sparse-checkout set clang-r522817
  export TOOLCHAIN_DIR="$tools/clang-r522817"
fi
"$TOOLCHAIN_DIR/bin/clang" --version
```

Keep this shell open. If you already have Clang elsewhere, set `TOOLCHAIN_DIR` to the directory containing `bin/clang`. The build script fetches the selected root driver and, for a ZIP build, AnyKernel3.

### Option A · Build the kernel ZIP

```bash
bash wonderful/build.sh --root ksun --jobs 8
(cd dist && sha256sum -c Wonderful-*-Linux-6.1.145-*-NoMount.zip.sha256)
```

The default `ksun` build includes KernelSU Next and SUSFS. Alternatives are `--root none`, `--root sukisu` and `--root bakasu`. NoMount is built in. Leave the original vendor graphics driver in place. Reduce `--jobs` if memory is limited.

Keep the ZIP, its SHA-256 file and the matching `.modules/` directory together in `dist/`. A clean build can generate a new module signing key. Verify the module set and the installed vendor, vendor_boot and DTBO against the [paired vendor guide](https://github.com/wonderful-mobile/android_kernel_samsung_a23xq/blob/wonderful-6.1-experiment/wonderful/PAIRED-VENDOR.md) before considering installation. Keep private signing keys out of packages.

### Option B · Build the Droidspaces test kernel

Use a separate clean checkout for this option. For a boot-only update, set `A23_VENDOR_CERT` to the **public certificate matching the modules already on the phone**. Replace the example path. If the certificate is unavailable, omit that variable only for offline compilation and treat the output as unverified.

```bash
A23_VENDOR_CERT=/path/to/module-cert.pem \
  bash wonderful/build.sh --root ksun --droidspaces --jobs 8
cat out/kernel/include/config/kernel.release
sha256sum out/kernel/arch/arm64/boot/Image
```

Expected release is `6.1.145-android14-0-a23xq`. The raw `Image`, modules and `out/kernel/Module.symvers` are inputs for checking driver compatibility. The raw image is not a flashable boot partition. A ZIP left over from an earlier build does not contain this build.

The [Smart installer guide](https://github.com/wonderful-mobile/android_kernel_samsung_a23xq/tree/wonderful-6.1-experiment/wonderful/migration) describes the separate, device-specific packaging and recovery tests. It requires verified private images and pinned hashes. A fresh checkout alone cannot reproduce the tested package.

## Troubleshooting

The generic script flags below apply only to branches that provide them. On A23 6.1 check `bash wonderful/build.sh --help`, the compiler directory and the module certificate first.

| Problem | Fix |
|---|---|
| `missing 'bc'` (or another tool) | Install the host packages above, or run via Nix (`shell.nix`). |
| `on NixOS, run this from the Nix shell` | Use `./run.sh`, or `nix-shell --run './build.sh ...'`. |
| `... does not apply cleanly` | The kernel changed under a patch. Report it, or see [Porting](porting.md). |
| Build fails after `git pull` | Re-run with `--clean`. |
