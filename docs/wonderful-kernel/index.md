# Wonderful Kernel

Wonderful Kernel is a custom Android kernel family. For each phone we start
from upstream or phone-maker kernel source, keep stock hardware drivers
working, and apply documented optimizations suited to that SoC.

- **Google Pixel 9 series (`zumapro`):** Android 17 (CP4A) Linux 6.1.177, KVM/QEMU vhost + THP + `io_uring`, iDroid/Mali-G715 DVFS tuning, boot-only pKVM ↔ nVHE toggle, ODPM power rails, hardware PPS charging limits, ECDSA P-256 signed metadata and KernelSU-Next + SUSFS + NoMount v23.
- **Samsung Exynos 9810 (`crownlte` / `star2lte` / `starlte`):** Linux 4.9.337, full EL2 KVM virtualization, live per-domain undervolting & FV tables, hardware charge bypass & limits, Mali-G72 & Exynos TMU/IPA thermal modes, Samsung Knox disabled, ECDSA P-256 signed metadata and KernelSU-Next + SUSFS + NoMount.
- **Samsung Galaxy A23 5G (`a23xq`):** Samsung One UI 6 Linux 5.4, Android Clang 12 `-O3` + ThinLTO, WALT scheduler preserved, `schedutil` + power-efficient workqueues, BBR + `fq_codel`, ZRAM LZ4/ZSTD + writeback, Samsung Knox removed and 7 root/Vanilla variants.

Every optimization is documented on [Tweaks](tweaks.md).

Next: [Install](install.md) · [Upgrade](upgrade.md) · [Wonderful Kernel Manager](../wonderful-manager/index.md)

## Devices {: #devices }

| Phone | Models | Codename | Kernel | ROM target | Manager support | Status |
|---|---|---|---|---|---|---|
| [Google Pixel 9 series](google-zumapro.md) | Pixel 9, 9 Pro, 9 Pro XL, 9 Pro Fold, 9a | `zumapro` | Linux 6.1.177 (GKI) | Stock Pixel ROM (AOSP may work) | **Full support** | Beta (`v1.0.0-beta1`) |
| [Samsung Galaxy Note 9 / S9 / S9+](samsung-exynos9810.md) | SM-N960F/N, SM-G960F/N, SM-G965F/N | `exynos9810` | Linux 4.9.337 | One UI port ROMs | **Full support** | Beta (`v1.0.0-beta1`) |
| [Samsung Galaxy A23 5G](samsung-a23xq.md) | SM-A236B, SM-A236E (any a23xq) | `a23xq` | Linux 5.4 (QGKI) | Stock One UI 6, GSIs, One UI ports | **Root-only** | Beta |

!!! note "Wonderful Kernel Manager on Galaxy A23 5G"
    Galaxy A23 5G works with [Wonderful Kernel Manager](../wonderful-manager/index.md)
    in **Superuser / root mode** (CPU/WALT governors, Adreno 619 KGSL GPU,
    ZRAM/I/O/TCP, audited script modules, per-app profiles and flasher).
    Wonderful's ECDSA P-256 build signing and `prctl` protocol are not enabled
    on `a23xq` yet because on-device testing is paused while the maintainer's
    A23 5G KG Guard is active.

## Variants

**Google Pixel 9 (`zumapro`)** `v1.0.0-beta1` ships as **KernelSU-Next + SUSFS + NoMount**
(recommended) or **Vanilla** (no built-in root).

**Samsung Exynos 9810** `v1.0.0-beta1` ships prebuilt zips for Galaxy Note 9 (`SM-N960F`),
Galaxy S9+ (`SM-G965F`) and Galaxy S9 (`SM-G960F`) in **KernelSU-Next + SUSFS + NoMount**
and **Vanilla** (Beta channel), plus **SukiSU + SUSFS + NoMount** and **BakaSU + SUSFS + NoMount**
(Experimental channel).

**Samsung Galaxy A23 5G (`a23xq`)** releases offer up to seven variants
differing only in built-in root manager and SUSFS (see
[Root managers](root-managers.md)):

| Variant | Root manager | SUSFS |
|---|---|---|
| Vanilla | None | No |
| KernelSU-Next | [KernelSU-Next](root-managers.md#kernelsu-next) | No |
| KernelSU-Next-SUSFS | [KernelSU-Next](root-managers.md#kernelsu-next) | [Yes](root-managers.md#susfs) |
| SukiSU | [SukiSU](root-managers.md#sukisu) | No |
| SukiSU-SUSFS | [SukiSU](root-managers.md#sukisu) | [Yes](root-managers.md#susfs) |
| BakaSU | [BakaSU](root-managers.md#bakasu) | No |
| BakaSU-SUSFS | [BakaSU](root-managers.md#bakasu) | [Yes](root-managers.md#susfs) |

## Before you install

!!! warning "Unlocking the bootloader wipes your phone"
    Back up all personal data before unlocking. On Samsung phones (Galaxy A23 5G
    and Exynos 9810), unlocking also trips Samsung Knox permanently (Samsung
    Pay, Samsung Pass and Secure Folder stop working).

!!! warning "ROM compatibility per device"
    - **Google Pixel 9 series (`zumapro`):** Optimized for **stock Google Pixel
      ROM**. Custom AOSP ROMs may work, but are not guaranteed.
    - **Samsung Exynos 9810 (Note 9 / S9 / S9+):** Optimized for **One UI port
      ROMs**. **Stock One UI and AOSP ROMs may not work or may bootloop.** You
      have been warned.
    - **Samsung Galaxy A23 5G (`a23xq`):** Made for **stock One UI**, **GSIs**
      and **One UI ports** only. Do not flash it on device-specific AOSP ROMs
      such as LineageOS builds for `a23xq`: they will not boot.

- Keep a backup of your stock `boot.img` (Samsung) or `init_boot.img` (Pixel 9).
- Do not make `/vendor` writable just because a third-party module asks you to:
  it can break the camera or prevent booting.
- Report bugs on the matching device repository under
  [github.com/wonderful-mobile](https://github.com/wonderful-mobile) or in the
  [Telegram chat](https://t.me/wonderful_mobile_chat).
