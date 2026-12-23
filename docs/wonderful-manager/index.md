# Wonderful Kernel Manager

![Wonderful Kernel Manager icon](../assets/icons/manager.svg){ width="80" }

**Wonderful Kernel Manager** is an open-source Android app for live kernel
telemetry, tuning, audited script modules, per-app profiles and AnyKernel3
flashing.

- Latest release: [GitHub Releases (`v1.0.0-beta1`)](https://github.com/wonderful-mobile/wonderful_manager/releases/tag/v1.0.0-beta1)
- Direct APK download: [`Wonderful_Kernel_Manager_v1.0.0-beta1.apk`](https://github.com/wonderful-mobile/wonderful_manager/releases/download/v1.0.0-beta1/Wonderful_Kernel_Manager_v1.0.0-beta1.apk)
- Source code: [wonderful-mobile/wonderful_manager](https://github.com/wonderful-mobile/wonderful_manager)

!!! note "Upgrading from earlier alpha builds"
    `v1.0.0-beta1` switches to the official Wonderful Mobile release signing
    key. Users updating from earlier debug-signed `1.0.0-alpha.*` builds need a
    one-time clean reinstall; all future `beta` and `1.0.0` updates will
    upgrade in place.

## Screenshots

![Wonderful Kernel Manager on Google Pixel 9 Pro XL](../assets/screenshots/overview-pixel.png){ width="260" loading="lazy" }
![Wonderful Kernel Manager on Samsung Galaxy Note 9](../assets/screenshots/overview-exynos.png){ width="260" loading="lazy" }

## Support levels

Wonderful Kernel Manager runs in two modes depending on the kernel on your
device:

| Device / Kernel | Mode | What works |
|---|---|---|
| **Google Pixel 9 series** (`zumapro`) with Wonderful Kernel | **Full Wonderful support** | ECDSA P-256 signed build verification, root-only `prctl` supercall, live ODPM power rails, read-only ASV/ECT FV table viewer, hardware charge bypass & PPS wattage/voltage/stop limits, Mali-G715 DVFS & VM/iDroid mode, boot-only pKVM ↔ nVHE toggle, thermal controls, CPU/ZRAM/I/O/TCP, audited script modules, per-app profiles, diagnostics and kernel flasher. |
| **Samsung Exynos 9810** (Note 9 / S9 / S9+) with Wonderful Kernel | **Full Wonderful support** | ECDSA P-256 signed build verification, root-only `prctl` supercall, live CPU/GPU/MIF/INT undervolting & FV tables, hardware charge bypass & current limits, Mali-G72 DVFS, Exynos TMU/IPA thermal modes, EL2 KVM tuning, audited script modules, per-app profiles, diagnostics and kernel flasher. |
| **Samsung Galaxy A23 5G** (`a23xq`) with Wonderful Kernel | **Superuser / root only** | CPU cluster frequencies & governors (`walt` / `schedutil`), Adreno 619 KGSL GPU (`devfreq`, throttling, adrenoboost, clocks), ZRAM/MGLRU/I/O/TCP, stock charging toggles (`input_suspend`, `batt_slate_mode`), audited script modules, per-app profiles, CPU time-in-state, wakeup sources, tabbed log viewer and kernel flasher. |
| **Any other rooted Android phone** (non-Wonderful kernel) | **Superuser / root only** | Standard root sysfs tuning for Snapdragon (Adreno KGSL / WALT), Mali/Exynos/Tensor and generic `devfreq` GPUs, ZRAM/I/O/TCP, script modules, per-app profiles and diagnostics. |

!!! note "Why Galaxy A23 5G uses root-only mode for now"
    Wonderful's own P-256 signed `build_info` and `prctl` protocol have not been
    added to `android_kernel_samsung_a23xq` yet because on-device kernel testing
    is paused while the maintainer's Galaxy A23 5G Samsung KG Guard is active.
    Everything that operates through standard root sysfs works on A23 5G today.

## Key features

### Telemetry & diagnostics

- **Overview & Device info:** Real-time CPU cluster clocks, GPU load, battery/ODPM
  wattage and signed Wonderful Kernel verification badge linking to the
  builder's GitHub profile.
- **CPU Time-in-State & Deep Sleep:** Per-cluster frequency residency and deep
  sleep percentage with session reset.
- **Wakeup sources:** Active kernel wake locks and event counts.
- **Log viewer:** Tabbed live `dmesg`, `pstore` crash logs and `logcat` viewer
  with search and export.

### Hardware tuning

- **CPU:** Per-cluster min/max frequencies, governor selection (`schedutil`,
  `walt`, `sched_bore`, etc.) and governor tunables.
- **GPU:** Mali DVFS (`zumapro` / `exynos9810`), Qualcomm Adreno KGSL
  (`devfreq`, `gpu_busy_percentage`, `throttling`, `adrenoboost`,
  `default_pwrlevel`, `force_clk_on`, `force_bus_on`) and generic `devfreq`
  fallback.
- **Voltage:** Live per-domain undervolting on Exynos 9810; read-only factory
  ASV/ECT FV table viewer on Pixel 9 (`zumapro`).
- **Power & charging:** Hardware bypass, wattage/voltage/current caps and
  stop-at-% on Wonderful kernels, plus stock sysfs charging switches on generic
  rooted kernels.
- **VMs & emulation:** One-tap VM/iDroid mode (`vm.max_map_count`, phantom
  process killer disable, Mali DVFS & `halt_poll_ns`) plus Pixel 9 boot-only
  pKVM ↔ nVHE toggle.
- **Memory, I/O & TCP:** ZRAM size/compression, MGLRU, swap, block I/O
  scheduler, read-ahead and TCP congestion control.

### Audited script modules & per-app profiles

- **Script modules:** Load optimization shell scripts from local `.sh` files,
  raw text or GitHub/GitLab/raw HTTPS URLs. Every script goes through a static
  security auditor that flags risky operations (destructive `rm`, `dd`/block
  writes, partition flashes, network fetches, `selinux`/`chmod` changes, hidden
  execs) and requires explicit source/risk acknowledgment before running. Boot
  execution verifies the script's SHA-256 hash so tampered files refuse to run.
- **Shared JSON profiles & per-app profiles:** Import audited JSON tuning
  profiles from URL or local storage, bind custom profiles to specific apps via
  the screen-aware `AppProfileService`, and switch modes from 3 Quick Settings
  tiles.

### Flasher & kernel updater

- Flash AnyKernel3 kernel zips directly from Android to either the **active slot**
  or the **inactive A/B slot (After OTA)**, preserving Wonderful Kernel,
  built-in KernelSU-Next, and optional nVHE (`Disable pKVM`) across Pixel OTAs
  without needing a PC or `fastboot`. Also backs up active or inactive boot
  partitions, and checks GitHub Releases with SHA-256 manifest verification.
