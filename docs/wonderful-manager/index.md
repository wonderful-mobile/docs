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

## Stock and third-party kernels

The download above is the public **beta1** release. The access tips and monitoring layout below describe **beta2 testing**. Some controls depend on the kernel, drivers and granted permissions.

On a kernel such as `6.1.138-android14-11-g0c3d559bcd85-ab14529422`, Overview shows **Linux 6.1.138** and the current access level. Open **Features** for the detected drivers. Manager only shows Wonderful build verification when the kernel provides the required metadata.

| Access | Available features |
|---|---|
| Read only | Public device data, monitoring and local benchmarks where Android allows them. |
| Shizuku started through ADB | Android logs, supported process actions, refresh rate, animation settings and frame monitoring where Android permits them. Start Shizuku and grant Manager access. Connecting a USB cable alone does not grant the app shell access. |
| Shizuku started with root | Root controls such as CPU, GPU, I/O, memory, TCP, charging and diagnostics, subject to the drivers and permissions on the phone. |
| Direct root through `su` | Root controls plus the AnyKernel3 ZIP flasher. Check the device, slot, vendor stack and backup before flashing. |

**Dismiss** hides one access tip for the current session. **Don’t show again** remembers that choice for that tip. To undo either choice, open **⋮ → Restore access tips**. Safety warnings stay visible.

**Hardware bypass charging** requests charge suspension on a supported charger. The battery may still contribute power under load. A switch state by itself cannot establish electrical isolation.

## Testing 1.0.0-beta2 on the Galaxy A23 5G {: #beta2 }

- Pick Balanced on first launch. The app keeps saved A23 tuning and boot settings separate by kernel release. Export a fresh profile after changing kernel lines. Older files without matching kernel information cannot be imported on A23.
- Open **Benchmarks & FPS** from Overview or the **⋮** menu. Run the same CPU or GPU probe several times. Compare median and p95 duration, then export CSV or JSON locally. Lower times are better.
- **Monitor & RAM Cleaner** shows memory stalls over 10 seconds and multi-generation LRU status when available. Eviction and refault counts cover recent generations and may fall as older samples expire.
- Start the live monitor in **Benchmarks & FPS** with root or Shizuku to record recent FPS, frame time, battery and sleep intervals. Floating FPS requires Android’s display-over-other-apps permission. The low FPS estimates need at least 100 and 1,000 sampled intervals. Gaps and changes between frame sources limit comparisons.
- Battery measurements include other processes running while an app is in front. Charge-counter estimates can be missing or noisy. Sleep estimates use elapsed time minus uptime. The monitor never wakes the phone for an exact sample.
- The optional 80% charge schedule lasts for one monitor session and follows local time. It checks on wake and preserves a lower cap. Stop normally to restore the previous limits. Check **Power** after an unexpected shutdown.
- On compatible builds, per-game controls can lower CPU and GPU floors during light scenes. The earlier thermal fallback uses Balanced at Android’s Light status. Device thermal limits remain active.
- If boot tuning is interrupted, the guard disables automatic tuning on the next attempt. Keep a separate recovery backup. The guard cannot fix a kernel failure before Android starts.

The namespace check looks for PID, mount, UTS and IPC support. A full Droidspaces distribution may require additional features. Use [TWRP for A23 migrations](../wonderful-kernel/samsung-a23xq.md#smart). Manager’s AnyKernel3 flasher cannot replace the four partitions.

### Thermal throttling on Galaxy A23 5G

Manager beta2 build 20910 adds controls under **Tune → Compute → Thermal throttling**. On supported Wonderful 0.9.5 builds, choose Gaming or Performance, then tap **Monitor current profile**. With the per-app watcher enabled, the selection applies to configured apps automatically.

| Mode | Manager response to Android Moderate or an active CPU/GPU cooling request |
|---|---|
| Stock | Switch Gaming and Performance to Balanced. |
| Relaxed | Switch Gaming to Performance. Keep Performance unchanged. |
| Bypass Soft | Keep the requested profile until Severe. |

Samsung and Qualcomm thermal management stay active in every mode. This selector controls Manager’s CPU and GPU minimum requests. It does not raise thermal trip temperatures or remove device frequency caps. Android Severe or higher sends Gaming and Performance to Balanced. The per-app **Earlier thermal fallback** option takes priority at Light. A reduction stays in place until the warning and detected cooling requests clear. Battery and Balanced never move up in response to a warning.

Manual monitoring checks while the screen is on. A manual preset change stops the session. Stopping a session during fallback keeps the lower preset. The mode and recent history reset when the Manager process ends.

Open **Sensors, limits and history** to inspect the individual sensors, current maximum frequencies and recent profile changes. The CPU and GPU summary uses the hottest available sensor in each group. The cooling readout covers recognized CPU and GPU cooling devices only. An unavailable reading appears as a dash. Other firmware or power limits may still apply.

## Screenshots

![Wonderful Kernel Manager on Google Pixel 9 Pro XL](../assets/screenshots/overview-pixel.png){ width="260" loading="lazy" }
![Wonderful Kernel Manager on Samsung Galaxy Note 9](../assets/screenshots/overview-exynos.png){ width="260" loading="lazy" }
![Wonderful Kernel Manager on Samsung Galaxy A23 5G](../assets/screenshots/overview-a23xq.png){ width="260" loading="lazy" }

## Support levels

Wonderful Kernel Manager runs in two modes depending on the kernel on your
device:

| Device / Kernel | Mode | What works |
|---|---|---|
| **Google Pixel 9 series** (`zumapro`) with Wonderful Kernel | **Full Wonderful support** | ECDSA P-256 signed build verification, root-only `prctl` supercall, live ODPM power rails, read-only ASV/ECT FV table viewer, hardware charge bypass & PPS wattage/voltage/stop limits, Mali-G715 DVFS & VM/iDroid mode, boot-only pKVM ↔ nVHE toggle, thermal controls, CPU/ZRAM/I/O/TCP, audited script modules, per-app profiles, diagnostics and kernel flasher. |
| **Samsung Exynos 9810** (Note 9 / S9 / S9+) with Wonderful Kernel | **Full Wonderful support** | ECDSA P-256 signed build verification, root-only `prctl` supercall, live CPU/GPU/MIF/INT undervolting & FV tables, hardware charge bypass & current limits, Mali-G72 DVFS, Exynos TMU/IPA thermal modes, EL2 KVM tuning, audited script modules, per-app profiles, diagnostics and kernel flasher. |
| **Samsung Galaxy A23 5G** (`a23xq`) with Wonderful Kernel | **Full Wonderful support** | ECDSA P-256 signed build verification (`v0.9.0+`), root-only `prctl` supercall, CPU cluster frequencies & governors (`walt` / `schedutil`), Adreno 619 KGSL GPU (`devfreq`, throttling, adrenoboost, clocks), ZRAM/MGLRU/I/O/BBRv3, stock charging toggles (`input_suspend`, `batt_slate_mode`), audited script modules, per-app profiles, CPU time-in-state, wakeup sources, tabbed log viewer and kernel flasher. |
| **Any other rooted Android phone** (non-Wonderful kernel) | **Superuser / root or Shizuku** | Standard root sysfs tuning for Snapdragon (Adreno KGSL / WALT), Mali/Exynos/Tensor and generic `devfreq` GPUs, ZRAM/I/O/TCP, script modules, per-app profiles and diagnostics. Shizuku supports root controls and ADB shell mode (`logcat`, process control, refresh rate & animation scale overrides, richer telemetry). |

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
