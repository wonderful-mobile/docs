# Samsung Galaxy A23 5G

![Samsung Galaxy A23 5G](https://dl.techtransthai.org/wonderful-mobile/devices/a23xq.webp){ width="96" }

!!! warning "Stock One UI, GSIs and One UI ports only"
    Wonderful Kernel for the Galaxy A23 5G is made for **stock One UI**,
    **GSIs** and **One UI ports**. **Do not use it on device-specific AOSP ROMs**
    such as LineageOS builds for `a23xq`: they will not boot. We will start
    working on a kernel for AOSP ROMs when those ROMs are ready.

| | |
|---|---|
| Model | Public 5.4 release tested on SM-A236B and SM-A236E |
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

## Choose the right package {: #compatibility }

Check **Settings → About phone → Software information → Kernel version** or run `adb shell uname -r`. Confirm your vendor image separately from the firmware and installation records. One UI 6.1 is an Android skin version and can run on Linux 5.4.

| Current setup | Supported path |
|---|---|
| Linux 5.4.254 with the stock Android 14 One UI 6 vendor, including compatible GSIs and ports | [Public 0.9.0 downloads](#download) for SM-A236B/E. Follow [first install](install.md#samsung-galaxy-a23-5g) or [same-line upgrade](upgrade.md#same-variant). |
| Rebuilt 5.4 vendor, including the private 0.9.5 Beta pair | Keep the exact paired kernel and modules. A public stock-vendor ZIP can break driver loading. |
| Linux 6.1.145 Experimental | No public ZIP. Keep the matched vendor, vendor_boot, DTBO and original graphics driver. See [building 6.1](../tools/building.md#a23-61). |
| Different ROM, unknown vendor or mixed partitions | Stop before flashing. Check the [recovery guide](../troubleshooting.md#a23-recovery). |

## Testing version 0.9.5 {: #testing }

The private **5.4 Beta** and **6.1 Experimental** Droidspaces builds use KernelSU Next, SUSFS and NoMount 24. Both ran a minimal container with its own PID 1 on the SM-A236E. A complete Linux distribution, container networking and extended use remain unverified. The tested GPU bin retains its stock 840 MHz limit.

The 5.4 build needs its matching set of 50 modules. The 6.1 build preserves `6.1.145-android14-0-a23xq` for driver compatibility. Check `uname -v` for the Wonderful build label. A warm restart passed, but earlier resets remain unexplained. See [known issues](../releases.md#testing).

### Smart installer and rollback {: #smart }

These instructions apply only to the private test packages for SM-A236E, bootloader `A236EXXSHEZI1` and the verified TWRP 3.7.1_12-0 image. The public AnyKernel3 ZIPs do not perform migrations.

1. Verify the checksums and keep an independent off-device backup of personal data and the complete partition set. Keep **Restore Previous** accessible in recovery.
2. In TWRP, check for at least 50% battery. Mount decrypted Data with writable `/data/adb` and leave Vendor unmounted. Reserve 1.5 GiB per full transaction or 160 MiB per boot-only transaction, plus the same space again for rollback.
3. Install the matching Smart ZIP in TWRP. A full migration replaces **vendor, DTBO, vendor_boot and boot**, including the ramdisk. A compatible 6.1 update can replace boot alone. The 5.4 downgrade accepts only the verified image sets. Stop if any check fails.
4. Record the backup path and wait for verification. Keep the receipts, backup storage and hidden history in `/data/adb`. Formatting Data destroys that history.
5. To undo the last successful transaction, mount the same storage and install **Restore Previous**. A boot-only 6.1 update can restore an earlier 6.1 build. If the saved hashes no longer match, stay in recovery and [collect logs](../troubleshooting.md#a23-recovery).

Only the 6.1 boot-only Smart path ran on the phone. The paired 5.4 images booted separately. The Beta ZIP, failure rollback and Restore Previous were tested using temporary files.

## Optimizations for Galaxy A23 5G on Linux 5.4

- **Compiler & CPU tuning:** Built with Android Clang 12 at `-O3` with ThinLTO, tuned for Cortex-A55/A78 while keeping Samsung's stock WALT scheduler and touch/boost settings.
- **Memory & storage:** Multi-Gen LRU (MGLRU) enabled by default, ZRAM with LZ4/ZSTD + writeback, `schedutil` default governor, power-efficient workqueues, and extra I/O schedulers (Kyber, BFQ, mq-deadline).
- **Networking:** TCP BBRv3 default congestion control and `fq_codel` queueing.
- **Build verification** uses ECDSA P-256 signed metadata.
- **Samsung Knox removed:** Knox hypervisor (`uh`, `RKP`, `KDP`), `HDM`, `DEFEX`, `PROCA`, `FIVE` and Knox network monitoring switched off.
- **Flexible root variants:** Beta builds for Vanilla (APatch-ready), KernelSU-Next and KernelSU-Next-SUSFS (`v3.4.2`), plus Experimental builds for SukiSU (`SukiSU-Nova v3.0.0`) and BakaSU (`v1.0.0`).

## Download {: #download }

!!! warning "Public Linux 5.4.254 builds only"
    Confirm the [vendor requirements](#compatibility) first. Do not install these files on Linux 6.1 or a rebuilt 5.4 vendor.

The [GitHub release for v0.9.0](https://github.com/wonderful-mobile/android_kernel_samsung_a23xq/releases/tag/v0.9.0) includes a `.sha256` file for each ZIP. [Check the digest](../releases.md#checksums) before installing.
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

Check [release limitations](../releases.md) and [troubleshooting](../troubleshooting.md). Report problems on
[GitHub](https://github.com/wonderful-mobile/android_kernel_samsung_a23xq/issues)
or in the [Telegram chat](https://t.me/wonderful_mobile_chat).

## Build it yourself

For **6.1 Experimental**, follow the [separate 6.1 instructions](../tools/building.md#a23-61). The commands below build **5.4**.

```bash
git clone -b wonderful-fourteen https://github.com/wonderful-mobile/android_kernel_samsung_a23xq.git
cd android_kernel_samsung_a23xq
./run.sh
```

See [Building the kernel](../tools/building.md).
