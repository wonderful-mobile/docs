# Samsung Galaxy A23 5G

![Samsung Galaxy A23 5G](https://dl.techtransthai.org/wonderful-mobile/devices/a23xq.webp){ width="96" }

!!! warning "Stock One UI, GSIs and One UI ports only"
    Wonderful Kernel for the Galaxy A23 5G is made for **stock One UI**,
    **GSIs** and **One UI ports**. **Do not use it on device-specific AOSP ROMs**
    such as LineageOS builds for `a23xq`: they will not boot. We will start
    working on a kernel for AOSP ROMs when those ROMs are ready.

| | |
|---|---|
| Model | Tested on SM-A236B and SM-A236E; any `a23xq` model with an unlockable bootloader should work |
| Codename | `a23xq` |
| SoC | Qualcomm Snapdragon 695 (2× Cortex-A78, 6× Cortex-A55, Adreno 619) |
| Kernel | Linux 5.4.254 (QGKI) |
| Built from | Samsung open source for firmware A236BXXSEEZB1 |
| Firmware | Android 14 vendor (One UI 6). Works with stock One UI, GSIs and One UI ports |
| Recovery | [Official TWRP](https://twrp.me/samsung/samsunggalaxya23xq.html) or [OrangeFox](https://orangefox.download/device/69396590902e7d0208fec47e) (plus `vbmeta.tar`) |
| Wonderful Kernel Manager | **Full support** (ECDSA P-256 signed `build_info`, root-only `prctl` supercall) |
| Status | Beta (`v0.9.0`; SukiSU / BakaSU variants are Experimental) |
| Source | [android_kernel_samsung_a23xq](https://github.com/wonderful-mobile/android_kernel_samsung_a23xq) |

!!! note "Wonderful Kernel Manager support"
    Starting with `v0.9.0`, Galaxy A23 5G includes Wonderful's root-only
    `prctl` supercall and ECDSA P-256 signed `build_info` alongside full
    Snapdragon 695 / Adreno 619 KGSL tuning: CPU cluster clocks & governors
    (`walt` / `schedutil`), Adreno 619 KGSL GPU (`devfreq`, throttling,
    adrenoboost, power levels), ZRAM/MGLRU/I/O/BBRv3 tuning, stock charging
    controls, audited script modules, per-app profiles, CPU time-in-state, logs
    and kernel flasher.

## Testing version 0.9.5

All eleven 0.9.5 packages include built-in NoMount v2.4.0. Manager shows **Built-in** on the Device page. Check **Settings → About phone → Software information → Kernel version** or run `uname -r` before choosing an archive.

| Installed Linux version | ZIP name includes | Requirements |
|---|---|---|
| 5.4.254 | `Linux-5.4.254` | Matching stock vendor files. Seven builds including optional SUSFS. |
| 6.1.145 | `Linux-6.1.145` | Experimental One UI 6.1 port with matching 6.1.145 vendor, vendor_boot and DTBO, supported LXS/TD4375 panel and original graphics module. Four builds. |

!!! warning "Use the installed kernel line"
    A ZIP replaces the kernel only. It cannot migrate between vendor stacks. Keep a working recovery and a complete matching backup before testing. Early boot SMMU faults are under investigation on the 6.1 port. The 6.1 kernel release string stays at `6.1.145-android14-0-a23xq` for module version matching. Matching the version alone does not guarantee that all vendor modules will load. Manager reads `0.9.5` from signed build information.

Start with Balanced and leave Apply on Boot off while testing. With 5.4, Gaming uses Adaptive AdrenoBoost when available. With 6.1, native GPU boost is optional. Compare the same workload at similar temperatures before deciding whether to keep it.

## Optimizations for Galaxy A23 5G on Linux 5.4

- **Compiler & CPU tuning:** Built with Android Clang 12 at `-O3` with ThinLTO, tuned for Cortex-A55/A78 while keeping Samsung's stock WALT scheduler and touch/boost settings.
- **Memory & storage:** Multi-Gen LRU (MGLRU) enabled by default, ZRAM with LZ4/ZSTD + writeback, `schedutil` default governor, power-efficient workqueues, and extra I/O schedulers (Kyber, BFQ, mq-deadline).
- **Networking:** TCP BBRv3 default congestion control and `fq_codel` queueing.
- **Build verification** uses ECDSA P-256 signed metadata.
- **Samsung Knox removed:** Knox hypervisor (`uh`, `RKP`, `KDP`), `HDM`, `DEFEX`, `PROCA`, `FIVE` and Knox network monitoring switched off.
- **Flexible root variants:** Beta builds for Vanilla (APatch-ready), KernelSU-Next and KernelSU-Next-SUSFS (`v3.4.2`), plus Experimental builds for SukiSU (`SukiSU-Nova v3.0.0`) and BakaSU (`v1.0.0`).

## Download {: #download }

Pick a zip from the
[GitHub release (`v0.9.0`)](https://github.com/wonderful-mobile/android_kernel_samsung_a23xq/releases/tag/v0.9.0)
(or older builds on
[dl.techtransthai.org](https://dl.techtransthai.org/wonderful-mobile/Wonderful-Kernel/a23xq/)).
Not sure which variant? See [Root managers](root-managers.md).

| Variant | Root manager | SUSFS | Channel | Zip (`v0.9.0`) |
|---|---|---|---|---|
| **Vanilla** | None | No | Beta | [`Wonderful-0.9.0-a23xq-Vanilla-0b6a43341cda.zip`](https://github.com/wonderful-mobile/android_kernel_samsung_a23xq/releases/download/v0.9.0/Wonderful-0.9.0-a23xq-Vanilla-0b6a43341cda.zip) |
| **KernelSU-Next** | [KernelSU-Next v3.4.2](https://github.com/KernelSU-Next/KernelSU-Next/releases/tag/v3.4.2) | No | Beta | [`Wonderful-0.9.0-a23xq-KernelSU-Next-0b6a43341cda.zip`](https://github.com/wonderful-mobile/android_kernel_samsung_a23xq/releases/download/v0.9.0/Wonderful-0.9.0-a23xq-KernelSU-Next-0b6a43341cda.zip) |
| **KernelSU-Next-SUSFS** | [KernelSU-Next v3.4.2](https://github.com/KernelSU-Next/KernelSU-Next/releases/tag/v3.4.2) | Yes (`v2.4.0`) | Beta | [`Wonderful-0.9.0-a23xq-KernelSU-Next-SUSFS-0b6a43341cda.zip`](https://github.com/wonderful-mobile/android_kernel_samsung_a23xq/releases/download/v0.9.0/Wonderful-0.9.0-a23xq-KernelSU-Next-SUSFS-0b6a43341cda.zip) |
| **SukiSU** | [SukiSU-Nova v3.0.0](https://github.com/SukiSU-Nova/SukiSU-Nova/releases/tag/v3.0.0) | No | Experimental | [`Wonderful-0.9.0-a23xq-SukiSU-0b6a43341cda.zip`](https://github.com/wonderful-mobile/android_kernel_samsung_a23xq/releases/download/v0.9.0/Wonderful-0.9.0-a23xq-SukiSU-0b6a43341cda.zip) |
| **SukiSU-SUSFS** | [SukiSU-Nova v3.0.0](https://github.com/SukiSU-Nova/SukiSU-Nova/releases/tag/v3.0.0) | Yes (`v2.4.0`) | Experimental | [`Wonderful-0.9.0-a23xq-SukiSU-SUSFS-0b6a43341cda.zip`](https://github.com/wonderful-mobile/android_kernel_samsung_a23xq/releases/download/v0.9.0/Wonderful-0.9.0-a23xq-SukiSU-SUSFS-0b6a43341cda.zip) |
| **BakaSU** | [BakaSU v1.0.0](https://github.com/Baka-SU/BakaSU/releases/tag/v1.0.0) | No | Experimental | [`Wonderful-0.9.0-a23xq-BakaSU-0b6a43341cda.zip`](https://github.com/wonderful-mobile/android_kernel_samsung_a23xq/releases/download/v0.9.0/Wonderful-0.9.0-a23xq-BakaSU-0b6a43341cda.zip) |
| **BakaSU-SUSFS** | [BakaSU v1.0.0](https://github.com/Baka-SU/BakaSU/releases/tag/v1.0.0) | Yes (`v2.4.0`) | Experimental | [`Wonderful-0.9.0-a23xq-BakaSU-SUSFS-0b6a43341cda.zip`](https://github.com/wonderful-mobile/android_kernel_samsung_a23xq/releases/download/v0.9.0/Wonderful-0.9.0-a23xq-BakaSU-SUSFS-0b6a43341cda.zip) |

Then follow the [Galaxy A23 5G install guide](install.md#samsung-galaxy-a23-5g)
or [Upgrade](upgrade.md).

## Notes for this phone

- Flashing recovery on `a23xq` requires **both** the TWRP/OrangeFox `.tar` in
  Odin's **AP** slot and a disabled **`vbmeta.tar`** in the **BL** or **CP**
  slot. See [Prepare recovery and `vbmeta.tar`](install.md#2-prepare-recovery-and-vbmetatar).
- Samsung's prebuilt vendor modules (camera, audio, Wi-Fi) are loaded as they
  are. That is why some debug options stay on: turning them off would change
  kernel structures those modules depend on.
- The A23 5G uses dynamic partitions. TWRP/OrangeFox can back up and flash
  **Boot**, but not the individual system partitions.

## Known issues

None reported for the current release. Report problems on
[GitHub](https://github.com/wonderful-mobile/android_kernel_samsung_a23xq/issues)
or in the [Telegram chat](https://t.me/wonderful_mobile_chat).

## Build it yourself

```bash
git clone https://github.com/wonderful-mobile/android_kernel_samsung_a23xq.git
cd android_kernel_samsung_a23xq
./run.sh
```

See [Building the kernel](../tools/building.md).
