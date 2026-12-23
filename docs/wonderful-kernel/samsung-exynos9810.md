# Samsung Exynos 9810 (Note 9 / S9 / S9+)

![Samsung Exynos 9810](../assets/devices/exynos9810.webp){ width="96" }

!!! warning "Optimized for One UI port ROMs (stock / AOSP may bootloop)"
    Wonderful Kernel for Exynos 9810 is optimized for **One UI port ROMs**.
    **Stock One UI and AOSP ROMs may not work or may bootloop.** You have been
    warned. Keep a TWRP backup of your boot image before flashing.

| | |
|---|---|
| Models | Galaxy Note 9 (`SM-N960F/N`, `crownlte`), Galaxy S9 (`SM-G960F/N`, `starlte`), Galaxy S9+ (`SM-G965F/N`, `star2lte`) |
| SoC | Samsung Exynos 9810 (4× Mongoose M3, 4× Cortex-A55, Mali-G72 MP18) |
| Kernel | Linux 4.9.337 (based on duhansysl's `exynos9810-kernel`) |
| ROM support | **One UI port ROMs** (stock One UI and AOSP may not work or may bootloop) |
| Wonderful Kernel Manager | **Full support** (ECDSA P-256 signed `build_info`, root-only `prctl` supercall) |
| Status | Beta (`v1.0.0-beta1`; SukiSU / BakaSU variants are Experimental) |
| Source | [android_kernel_samsung_exynos9810](https://github.com/wonderful-mobile/android_kernel_samsung_exynos9810) |

## Optimizations for Exynos 9810

- **EL2 KVM virtualization:** Full ARM64 EL2 KVM support with `vhost-net`, `vhost-vsock`, THP, BPF JIT, ARMv8.2 LSE atomics and tunable `kvm.halt_poll_ns` for running Linux/ARM64 VMs in QEMU.
- **Live undervolting & FV tables:** Optional per-domain voltage margins and live frequency-voltage table control for CPU clusters, GPU, MIF and INT directly in Wonderful Kernel Manager.
- **GPU & thermal control:** Mali-G72 DVFS tuning and selectable Exynos TMU/IPA thermal modes.
- **Hardware charging limits:** Charge bypass and current/limit controls exposed through the root-only `prctl` interface.
- **Samsung Knox removed:** Knox hypervisor, DEFEX, PROCA and FIVE switched off.
- **Built-in root & signed metadata:** KernelSU-Next, SUSFS and NoMount with ECDSA P-256 signed build verification.

## Download {: #download }

Releases are hosted on
[GitHub Releases (`v1.0.0-beta1`)](https://github.com/wonderful-mobile/android_kernel_samsung_exynos9810/releases/tag/v1.0.0-beta1)
for **Galaxy Note 9 (`SM-N960F` / `crownlte`)**, **Galaxy S9+ (`SM-G965F` / `star2lte`)**,
and **Galaxy S9 (`SM-G960F` / `starlte`)**:

- **KernelSU-Next + SUSFS + NoMount (Recommended, Beta):**
  - Note 9 (`SM-N960F`): [`Wonderful-1.0.0-beta1-N960F-KernelSU-Next-SUSFS-NoMount-c4b8fc93b785.zip`](https://github.com/wonderful-mobile/android_kernel_samsung_exynos9810/releases/download/v1.0.0-beta1/Wonderful-1.0.0-beta1-N960F-KernelSU-Next-SUSFS-NoMount-c4b8fc93b785.zip)
  - S9+ (`SM-G965F`): [`Wonderful-1.0.0-beta1-G965F-KernelSU-Next-SUSFS-NoMount-c4b8fc93b785.zip`](https://github.com/wonderful-mobile/android_kernel_samsung_exynos9810/releases/download/v1.0.0-beta1/Wonderful-1.0.0-beta1-G965F-KernelSU-Next-SUSFS-NoMount-c4b8fc93b785.zip)
  - S9 (`SM-G960F`): [`Wonderful-1.0.0-beta1-G960F-KernelSU-Next-SUSFS-NoMount-c4b8fc93b785.zip`](https://github.com/wonderful-mobile/android_kernel_samsung_exynos9810/releases/download/v1.0.0-beta1/Wonderful-1.0.0-beta1-G960F-KernelSU-Next-SUSFS-NoMount-c4b8fc93b785.zip)
  - Manager: [KernelSU-Next v3.4.2](https://github.com/KernelSU-Next/KernelSU-Next/releases/tag/v3.4.2) (UAPI v5)
- **Vanilla (No root, Beta):**
  - Note 9 (`SM-N960F`): [`Wonderful-1.0.0-beta1-N960F-Vanilla-c4b8fc93b785.zip`](https://github.com/wonderful-mobile/android_kernel_samsung_exynos9810/releases/download/v1.0.0-beta1/Wonderful-1.0.0-beta1-N960F-Vanilla-c4b8fc93b785.zip)
  - S9+ (`SM-G965F`): [`Wonderful-1.0.0-beta1-G965F-Vanilla-c4b8fc93b785.zip`](https://github.com/wonderful-mobile/android_kernel_samsung_exynos9810/releases/download/v1.0.0-beta1/Wonderful-1.0.0-beta1-G965F-Vanilla-c4b8fc93b785.zip)
  - S9 (`SM-G960F`): [`Wonderful-1.0.0-beta1-G960F-Vanilla-c4b8fc93b785.zip`](https://github.com/wonderful-mobile/android_kernel_samsung_exynos9810/releases/download/v1.0.0-beta1/Wonderful-1.0.0-beta1-G960F-Vanilla-c4b8fc93b785.zip)
- **SukiSU + SUSFS + NoMount (Experimental):**
  - Available for `N960F`, `G965F` and `G960F` on the [GitHub release page](https://github.com/wonderful-mobile/android_kernel_samsung_exynos9810/releases/tag/v1.0.0-beta1)
  - Manager: [SukiSU-Nova v3.0.0](https://github.com/SukiSU-Nova/SukiSU-Nova/releases/tag/v3.0.0) (UAPI v6)
- **BakaSU + SUSFS + NoMount (Experimental):**
  - Available for `N960F`, `G965F` and `G960F` on the [GitHub release page](https://github.com/wonderful-mobile/android_kernel_samsung_exynos9810/releases/tag/v1.0.0-beta1)
  - Manager: [BakaSU v1.0.0](https://github.com/Baka-SU/BakaSU/releases/tag/v1.0.0) (UAPI v7)
- Companion app:
  [Wonderful Kernel Manager (`v1.0.0-beta1`)](https://github.com/wonderful-mobile/wonderful_manager/releases/tag/v1.0.0-beta1)

!!! note "Korean N-models (`SM-N960N` / `SM-G960N` / `SM-G965N`)"
    Prebuilt zips target international `F` (`eur`) models. Korean `N` (`kor`)
    models can be compiled directly from
    [android_kernel_samsung_exynos9810](https://github.com/wonderful-mobile/android_kernel_samsung_exynos9810)
    with `--region kor`.

## Install

Follow the [Samsung Exynos 9810 install guide](install.md#samsung-exynos-9810):

1. Unlock the bootloader ([Note 9 / Exynos 9810 video](https://www.youtube.com/watch?v=3TIhxSPJWZ0)).
2. Enter Download mode (**Volume Down + Bixby** while plugging USB to PC).
3. Flash TWRP `.tar` (official from [twrp.me](https://twrp.me/Devices/Samsung/)
   or recommended One UI Port TWRP from
   [this Google Drive folder](https://drive.google.com/drive/folders/1uh5HX2dMB3bgLv2UY_kJoRZXqP8Qlt73))
   via Odin **AP** or **BL** slot.
4. Install your custom ROM / One UI port if using one, back up **Boot** in TWRP,
   and flash the Wonderful Kernel zip.

## Notes for this phone

- Live undervolting is optional and starts at `0 mV` stock margins. Test small
  steps before enabling apply-on-boot so you do not cause random reboots.
- Report problems on
  [GitHub](https://github.com/wonderful-mobile/android_kernel_samsung_exynos9810/issues)
  or in the [Telegram chat](https://t.me/wonderful_mobile_chat).

## Build it yourself {: #build-it-yourself }

```bash
git clone -b wonderful https://github.com/wonderful-mobile/android_kernel_samsung_exynos9810.git
cd android_kernel_samsung_exynos9810

# Interactive prompt (uses Nix automatically when available):
./run.sh

# Non-interactive examples:
./run.sh --device crownlte --root ksun --susfs --nomount         # Galaxy Note 9 (SM-N960F)
./run.sh --device star2lte --root ksun --susfs --nomount         # Galaxy S9+ (SM-G965F)
./run.sh --device starlte  --root ksun --susfs --nomount         # Galaxy S9 (SM-G960F)
./run.sh --device crownlte --region kor --root ksun --susfs      # Korean N-model (SM-N960N)
```

The flashable AnyKernel3 zip is written to `dist/`. Useful options (run
`./build.sh --help` for the full list):

| Option | Meaning |
|---|---|
| `-d, --device crownlte\|star2lte\|starlte` | Target model: Note 9 (`crownlte`), S9+ (`star2lte`) or S9 (`starlte`) |
| `--region eur\|kor` | `eur` (`F` models, default) or `kor` (`N` models) |
| `-r, --root none\|ksun\|sukisu\|bakasu` | Built-in root manager (default: `none`) |
| `-s, --susfs` | Add SUSFS (with `ksun`, `sukisu` or `bakasu`) |
| `--nomount` | Build in NoMount v2.3.1 (mountless module overlay for Linux 4.9) |
| `--undervolt LIST` | Boot-time voltage margins in µV, e.g. `big=-12500,lit=-12500` (`big`, `lit`, `mif`, `g3d`, `int`) |
| `--experimental[=LIST]` | Opt-in tuning patches (`touch`, `gpu`, `mif`, `boost`, `wifi`, `kswapd`, `inline`, `carveout`, `relr`) |
| `--clean` | Delete the device's `out/` directory before building |

See [Building the kernel](../tools/building.md) for prerequisites and Nix setup.
