# Google Pixel 9 series (`zumapro`)

![Google Pixel 9 series](../assets/devices/zumapro.webp){ width="96" }

!!! note "ROM compatibility"
    Wonderful Kernel for `zumapro` is optimized for **stock Google Pixel ROM**
    (Android 17 CP4A / Android 16). Custom AOSP ROMs may work, but are not
    officially targeted or guaranteed.

| | |
|---|---|
| Models | Pixel 9 (`tokay`), Pixel 9 Pro (`caiman`), Pixel 9 Pro XL (`komodo`), Pixel 9 Pro Fold (`comet`), Pixel 9a (`tegu`) |
| Codename | `zumapro` |
| SoC | Google Tensor G4 (1× Cortex-X4, 3× Cortex-A720, 4× Cortex-A520, Mali-G715) |
| Kernel | Linux 6.1.177 (GKI, based on Android 17 CP4A / Tensynos) |
| ROM support | Optimized for **stock Google Pixel ROM** (custom AOSP ROMs may work) |
| Wonderful Kernel Manager | **Full support** (ECDSA P-256 signed `build_info`, root-only `prctl` supercall) |
| Status | Beta (`v1.0.0-beta1`) |
| Source | [android_kernel_google_zumapro](https://github.com/wonderful-mobile/android_kernel_google_zumapro) |

## Optimizations for Pixel 9 (`zumapro`)

- **KVM & QEMU virtualization:** `vhost-net`, `vhost-vsock`, `vhost-scsi`, Transparent Huge Pages (THP), `io_uring`, seccomp cache, raised `vm.max_map_count` and tunable `halt_poll_ns`.
- **iDroid & GPU responsiveness:** Fast Mali-G715 DVFS polling/ramp and VM & emulation mode toggle in Wonderful Kernel Manager.
- **Boot-only pKVM ↔ nVHE switching:** Toggle between protected KVM (pKVM) and non-protected EL2 KVM (nVHE for QEMU) by patching `boot.img` only, leaving `vendor_boot` and `dm-verity` intact.
- **Hardware charging & ODPM telemetry:** Hardware charge bypass, PPS wattage/voltage limits, charge-stop thresholds and live ODPM power rail readings.
- **Factory ASV / ECT FV table reader:** Live read-only inspection of per-domain factory frequency-voltage tables. Production Tensor G4 ACPM firmware hardware-locks voltage writes (`rej-margin-cmd`), so undervolting sliders are intentionally disabled rather than silently doing nothing.
- **Built-in root & signed metadata:** KernelSU-Next, SUSFS and NoMount v23 with ECDSA P-256 signed build verification.

## Download {: #download }

Releases are hosted on
[GitHub Releases (`v1.0.0-beta1`)](https://github.com/wonderful-mobile/android_kernel_google_zumapro/releases/tag/v1.0.0-beta1):

- **KernelSU-Next + SUSFS + NoMount (Recommended, Beta):**
  [`Wonderful-1.0.0-beta1-zumapro-KSUN-SUSFS-e7ae52bd.zip`](https://github.com/wonderful-mobile/android_kernel_google_zumapro/releases/download/v1.0.0-beta1/Wonderful-1.0.0-beta1-zumapro-KSUN-SUSFS-e7ae52bd.zip)
  (use [KernelSU-Next Manager v3.4.2](https://github.com/KernelSU-Next/KernelSU-Next/releases/tag/v3.4.2))
- **Vanilla (No root, Beta):**
  [`Wonderful-1.0.0-beta1-zumapro-Vanilla-e7ae52bd.zip`](https://github.com/wonderful-mobile/android_kernel_google_zumapro/releases/download/v1.0.0-beta1/Wonderful-1.0.0-beta1-zumapro-Vanilla-e7ae52bd.zip)
- Companion app:
  [Wonderful Kernel Manager (`v1.0.0-beta1`)](https://github.com/wonderful-mobile/wonderful_manager/releases/tag/v1.0.0-beta1)

## Install

Follow the [Google Pixel 9 install guide](install.md#google-pixel-9):

1. Unlock the bootloader ([Android official guide](https://source.android.com/docs/core/architecture/bootloader/locking_unlocking)).
2. Extract stock `init_boot.img` from your matching
   [Google Factory Image](https://developers.google.com/android/images).
3. Patch `init_boot.img` using KernelSU or KernelSU-Next and flash it via
   `fastboot flash init_boot kernelsu_patched_*.img`.
4. Flash the Wonderful AnyKernel3 zip with
   [Wonderful Kernel Manager](https://github.com/wonderful-mobile/wonderful_manager/releases),
   [Kernel Flasher (`v1.0.0-alpha21+allow-errors`)](https://github.com/capntrips/KernelFlasher/releases/tag/v1.0.0-alpha21%2Ballow-errors),
   or your root manager's **AnyKernel3 kernel flash** (not module install).
5. **After flashing, reboot to fastboot / bootloader FIRST** and restore your
   stock `init_boot.img` from your PC (`fastboot flash init_boot init_boot.img`,
   then `fastboot reboot`). Because Wonderful Kernel already includes
   KernelSU-Next built into the kernel, restoring stock `init_boot.img` avoids
   conflicts with the temporary patched `init_boot`. Then you are good to go.

## Notes for this phone

- **Built-in root vs. LKM mode:** Wonderful Kernel compiles vendor modules
  into `vmlinux` (`CONFIG_INTEGRATE_MODULES=y` with GCC 14.2.0) so stock
  `vendor_dlkm` and `dm-verity` stay untouched. Because external `.ko` module
  loading is disabled, stock GKI KernelSU LKM (`init_boot.img` patching) cannot
  load `kernelsu.ko` on this kernel — use the built-in **KernelSU-Next** zip
  (and restore stock `init_boot.img`), or use **APatch** on the **Vanilla** zip.
- **Do not disable `dm-verity`:** Wonderful Kernel patches `boot.img` only and
  preserves `vendor_boot`.
- **Voltage writes are firmware-locked:** Tensor G4 ACPM firmware enforces
  read-only APM SRAM FV tables. Live ASV/ECT tables remain visible in
  Wonderful Kernel Manager.
- Report problems on
  [GitHub](https://github.com/wonderful-mobile/android_kernel_google_zumapro/issues)
  or in the [Telegram chat](https://t.me/wonderful_mobile_chat).

## Build it yourself {: #build-it-yourself }

```bash
git clone -b wonderful-17 https://github.com/wonderful-mobile/android_kernel_google_zumapro.git
cd android_kernel_google_zumapro

# On NixOS / distros with Nix:
nix-shell --run "./build.sh"

# On Ubuntu / Debian / Arch (with standard kernel build packages installed):
./build.sh
```

`build.sh` automatically downloads the official GCC 14.2.0 `aarch64`
cross-toolchain (cached in `~/.cache/wonderful/`) and AnyKernel3, merges
`wonderful/wonderful.config` over `zumapro_defconfig`, compiles `Image.lz4` +
`zumapro` DTBs, and packs a flashable zip in `dist/`.

| Option | Meaning |
|---|---|
| `--clean` | Wipe `out/zumapro` before building |
| `--no-ksu` | Build without KernelSU-Next / SUSFS |
| `--jobs N` | Parallel build jobs (default: all CPU cores) |
| `--quiet` | Write compiler output only to `out/zumapro/build.log` |

See [Building the kernel](../tools/building.md) for prerequisites and Nix setup.
