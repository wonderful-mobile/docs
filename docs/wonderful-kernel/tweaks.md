# Tweaks

What Wonderful Kernel changes compared to each device's stock kernel. Every
change is chosen per SoC so vendor drivers, cameras and firmware features keep
working.

!!! note "Voltage & overclocking policy"
    - **Snapdragon 695 (`a23xq`) & Google Tensor G4 (`zumapro`):** CPU/GPU
      voltage control is hardware-locked by device firmware (Tensor ACPM
      rejects margin IPC and protects the APM SRAM FV table read-only).
      Wonderful Kernel does not fake unsupported sliders; on Pixel 9 we expose
      a **read-only** factory ASV/ECT FV table reader instead.
    - **Samsung Exynos 9810 (`exynos9810`):** Supports optional live per-domain
      voltage margins (undervolting) starting at stock `0 mV` offsets in
      Wonderful Kernel Manager, plus optional boot-time `--undervolt` flags.

---

## Google Pixel 9 series (`zumapro`)

Built on Android 17 (CP4A) Linux 6.1.177 (based on Tensynos) with
[wonderful.config](https://github.com/wonderful-mobile/android_kernel_google_zumapro/blob/wonderful-17/wonderful/wonderful.config),
targeting **stock Google Pixel ROM** while keeping `vendor_boot`, `vendor_dlkm`
and `dm-verity` intact.

### Performance & CPU

| Tweak | What it does |
|---|---|
| GCC 14.2.0 aarch64 build | Compiled with the official kernel.org GCC 14.2.0 cross-toolchain for `arm64`. |
| Low idle little OPPs (`324` / `610 MHz`) | Exposes lower Cortex-A520 idle frequency steps in DTS for lower standby power draw. |
| Power-efficient workqueues | Enables `WQ_POWER_EFFICIENT_DEFAULT` so unbound kernel work runs on already-awake cores. |
| Seccomp ancestor allow cache | Short-circuits repeated ancestor seccomp filter chain evaluations for lower syscall overhead in sandboxed apps and containers. |
| Kyber I/O scheduler | Adds `MQ_IOSCHED_KYBER` alongside stock UFS multiqueue schedulers. |

### Virtualization (KVM / QEMU), iDroid & Containers

| Tweak | What it does |
|---|---|
| KVM / QEMU VirtIO & vhost stack | Enables `VHOST_NET`, `TAP`, `MACVTAP`, and built-in VirtIO (`net`, `blk`, `console`, `balloon`, `input`, `mmio`, `pci`, `vsock`, `dma-buf`). |
| Boot-only pKVM ↔ nVHE toggle | Embeds a `WND_PKVM_OFF` marker in `boot.img` so Wonderful Kernel Manager can switch between Protected KVM (pKVM) and standard nVHE (needed for QEMU) without touching `vendor_boot` or `dm-verity`. |
| KVM MPAM ID masking | Hides unsupported MPAM feature bits from ARM64 KVM guests in `read_id_reg` so Linux guests boot cleanly. |
| Memory headroom for VMs & iDroid | Raises `DEFAULT_MAX_MAP_COUNT` to `262144` and enables `TRANSPARENT_HUGEPAGE` (`madvise` only), `HUGETLBFS`, `KSM` and `IO_URING`. |
| Full Droidspaces-OSS container stack | Drops `cgroup_disable=pressure` for per-cgroup PSI (`lmkd` & `systemd`), enables all namespaces (`pid`, `uts`, `ipc`, `net`, `user`), `CFS_BANDWIDTH`, `OVERLAY_FS`, `DEVTMPFS`, `VETH`, `BRIDGE`, `MACVLAN` and full IPv4/IPv6 `iptables`/`nftables`/NAT/ipset netfilter support. |

### Power, Charging, Thermal & ASV

| Tweak | What it does |
|---|---|
| Hardware charge bypass | Adds `bypass_charging` sysfs and PPS bypass voting in `google_charger` so the phone can run directly off USB power without cycling the battery. |
| Charge wattage, current & voltage caps | Exposes `google_charger` current/voltage limit controls for cooler charging and battery longevity. |
| ODPM power rails | Keeps Google ODPM rail telemetry accessible for real-time per-subsystem wattage monitoring in Wonderful Kernel Manager. |
| Read-only ASV / ECT FV table reader | Exposes factory frequency-voltage tables and checks Tensor ACPM `MARGIN_REQ` replies accurately (voltage writes stay hardware-locked by ACPM firmware). |

### Memory & Networking

| Tweak | What it does |
|---|---|
| MGLRU & PSI | Multi-Gen LRU (`LRU_GEN`) enabled by default with memory cgroup PSI accounting. |
| ZRAM LZ4, ZSTD & writeback | Enables `CRYPTO_LZ4`, `CRYPTO_ZSTD` and `ZRAM_GS_WRITEBACK` for compressed swap. |
| Google BBRv3 + TCP PLB | Backports Google's BBRv3 congestion control and TCP Protective Load Balancing with `fq` default qdisc (`fq_codel` also built in). |

### Root, Hiding & Signed Protocol

| Tweak | What it does |
|---|---|
| KernelSU-Next (v3.4.2 / UAPI 5) | Built-in with SUSFS inline hooks, LTO SELinux lookup fix and boot throne scan fix. |
| SUSFS v2.4.0 | Full SUSFS suite (`sus_path`, `sus_mount`, `sus_kstat`, `spoof_uname`, `spoof_cmdline_or_bootconfig`, `open_redirect`, `sus_map`, symbol hiding). |
| NoMount v23 | Built-in mountless path-redirection subsystem (`CONFIG_NOMOUNT=y`). |
| Root-only `prctl` & ECDSA P-256 signing | Replaces world-readable `/sys/kernel/wonderful` with a root-only `prctl` supercall and signs `build_info` with ECDSA P-256 for verified badges in Wonderful Kernel Manager. |

---

## Samsung Exynos 9810 (Note 9 / S9 / S9+)

Built on Linux 4.9.337 (based on duhansysl's DS-ACK) with
[wonderful.config](https://github.com/wonderful-mobile/android_kernel_samsung_exynos9810/blob/wonderful/wonderful/wonderful.config),
optimized for **One UI port ROMs**.

### Performance, Compiler & Storage

| Tweak | What it does |
|---|---|
| Clang + ThinLTO | Compiled with ThinLTO by default with tunable cross-module import limits (`--lto thin\|full` supported in `build.sh`). |
| `deadline` default I/O scheduler | Replaces CFQ (which idles queues for 8 ms) with `deadline` for lower latency on UFS 2.1 flash. |
| Storage & filesystem logging removed | Disables `SCSI_UFS_CMD_LOGGING`, `UFS_DATA_LOG` / magic-word buffer `memcpy`, `F2FS_STRICT_BUG_ON`, `F2FS_SEC_BLOCK_OPERATIONS_DEBUG`, `SDFAT_DEBUG`, `NTFS_DEBUG` and `MMC_DW_DEBUG`. |
| Hot-path debug checks stripped | Disables `DEBUG_ATOMIC_SLEEP`, `DEBUG_LIST`, `CGROUP_DEBUG`, `TIMER_STATS`, `DEBUG_NOTIFIERS_PRINT_ELAPSED_TIME`, `ARM_EXYNOS_DEVFREQ_DEBUG`, `SEC_PM_DEBUG`, `ECT_DUMP`, `SECURITY_SELINUX_AVC_STATS` and `IKHEADERS` (keeps `DEBUG_INFO_REDUCED` needed by DECON). |
| Opt-in `--experimental` patches | Optional build-time tuning sets: `touch` (shorter touch boost), `gpu` (lower mid-clock floors), `mif` (lower big-core bus floor), `boost` (gentler LITTLE ramp), `wifi` (no per-packet Wi-Fi logging), `kswapd` (LITTLE-only kswapd), `inline` (extra ThinLTO inlining), `carveout` (~26 MB RAM freed + `ramoops`), and `relr` (~4 MB smaller image). |

### Virtualization (EL2 KVM) & Containers

| Tweak | What it does |
|---|---|
| ARM64 EL2 KVM (`EXYNOS_KVM_EL2`) | Bootstraps the EL2 hyp-stub via Exynos `EL3_MON` SMC (`0xC2000400`/`0xC2000401`) while Samsung uH/TIMA stay disabled, enabling hardware-accelerated QEMU VMs. |
| S1PTW read-only memslot fix | Allows stage-1 page-table-walk faults on read-only stage-2 memslots so ARM64 Linux guests run reliably under KVM. |
| VirtIO & vhost accelerators | Enables `VHOST`, `VHOST_NET`, `VHOST_VSOCK`, `TUN`, `MACVTAP` and VirtIO (`net`, `blk`, `console`, `balloon`, `mmio`, `pci`). |
| VM memory features | Enables `TRANSPARENT_HUGEPAGE` (`madvise` only), `HUGETLBFS` and `KSM`. |
| Droidspaces-OSS container parity | Enables `SYSVIPC`, `POSIX_MQUEUE`, all namespaces (`uts`, `ipc`, `net`, `pid`, `user`), `CFS_BANDWIDTH`, `CGROUP_NET_PRIO`, `VETH`, `BRIDGE`, `MACVLAN`, `OVERLAY_FS`, `DEVTMPFS` and IPv4/IPv6 NAT masquerading. |

### Power, Battery, Voltage & Thermal

| Tweak | What it does |
|---|---|
| Power-efficient workqueues | Enables `WQ_POWER_EFFICIENT_DEFAULT` so background work avoids waking idle cores. |
| Live per-domain undervolting & FV tables | Fixes `/sys/power/percent_margin/*_margin_percent` and retains `CMUCAL_DEBUG` `set_margin` so CPU (`big`, `lit`), `g3d`, `mif` and `int` voltage margins can be tuned live in Wonderful Kernel Manager (defaults to `0 mV`) or at build time via `--undervolt`. |
| Hardware charging controls | Exposes hardware charge bypass and charging current limits to Wonderful Kernel Manager. |
| Mali-G72 DVFS & thermal modes | Keeps Mali-G72 frequency/highspeed controls and selectable Exynos TMU/IPA thermal modes tunable at runtime. |

### Memory & Networking

| Tweak | What it does |
|---|---|
| ZRAM with NEON LZ4 & ZSTD | Defaults ZRAM to `lz4` (using Samsung's ARMv8 NEON decompressor) with `zstd` also built in; drops dead `CLEANCACHE` and `MM_EVENT_STAT` hooks. |
| BBR + `fq` / `fq_codel` | Backports TCP BBR with internal pacing as default congestion control alongside `fq` default qdisc (`fq_codel` also available). |

### Root, Knox Removal & Signed Protocol

| Tweak | What it does |
|---|---|
| Samsung Knox removed | Knox hypervisor (`uh`/TIMA), `DEFEX`, `PROCA` and `FIVE` are disabled so root and EL2 KVM work cleanly. |
| Root managers & SUSFS | Supports KernelSU-Next (v3.4.2 UAPI 5 + `legacy-susfs-v2`), SukiSU, BakaSU or Vanilla via `build.sh`, with optional SUSFS and built-in **NoMount v2.3.1** (`--nomount`). |
| Root-only `prctl` & ECDSA P-256 signing | Exposes hardware controls and ECDSA P-256 signed `build_info` through a root-only `prctl` supercall for Wonderful Kernel Manager. |

---

## Samsung Galaxy A23 5G (`a23xq`)

Built from Samsung's One UI 6 Linux 5.4 source (`A236BXXSEEZB1`) while keeping
stock prebuilt vendor modules (camera, audio, Wi-Fi) working.

### Performance

| Tweak | What it does |
|---|---|
| Clang `-O3` build | The whole kernel is compiled with Android Clang 12 at optimization level 3. |
| ThinLTO | Link-time optimization across the whole kernel, for smaller and faster code. |
| Cortex-A55 tuning | Code is scheduled for the phone's efficiency cores, which also runs well on the two Cortex-A78 cores. |
| Stock-tuned scheduler | Samsung's own scheduler (WALT) and boost settings are kept, so touch and app launches stay responsive. |
| I/O schedulers | Kyber, BFQ and mq-deadline are available in addition to Samsung's SSG. |

### Battery, networking & memory

| Tweak | What it does |
|---|---|
| `schedutil` by default | CPU frequency follows the scheduler's real load instead of guessing. |
| Power-efficient workqueues | Background kernel work runs on an already-awake core instead of waking an idle one. |
| Debug info removed | Less RAM spent on kernel debug symbols phones do not use. |
| More governors | `performance`, `powersave`, `userspace`, `ondemand` and `conservative` are available for tuning apps. |
| BBR + `fq_codel` | Google's congestion control and short-queue scheduling for lower lag on mobile and Wi-Fi. |
| ZRAM with LZ4, ZSTD & writeback | Fast or strong RAM compression, plus writeback of idle compressed pages to storage. |

### Root and freedom

| Tweak | What it does |
|---|---|
| Root built in (optional) | KernelSU-Next, SukiSU or BakaSU, chosen when you download. See [Root managers](root-managers.md). |
| SUSFS (optional) | Hides root from apps that block rooted phones. Available with every root manager. |
| APatch compatible | The Vanilla kernel can be patched with APatch. |

### Samsung Knox removed {: #samsung-knox-removed }

Samsung's kernel ships several Knox security and monitoring features that block
root and add per-process / per-connection overhead. Wonderful Kernel switches
them off on Samsung targets (`a23xq` and `exynos9810`):

| Stock feature | What it does | Why it is off |
|---|---|---|
| `uh`, `RKP`, `KDP` | Knox hypervisor locking kernel memory and credentials | Blocks APatch, root and EL2 KVM |
| `HDM` | Knox hypervisor device manager | Depends on the hypervisor |
| `DEFEX` | Samsung's root and exec restrictions | Kills or blocks root processes |
| `PROCA`, `FIVE` | Integrity checks on every started process and file | Not useful once unlocked, adds overhead on every exec |
| Knox NCM | Enterprise per-app network connection monitoring | Not needed outside managed work phones |

Knox is already tripped permanently once the bootloader is unlocked, so Knox
apps such as Secure Folder and Samsung Pay stop working either way.
