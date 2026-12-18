# Tweaks

What Wonderful Kernel changes compared to each device's stock kernel. Every
change is chosen per SoC so vendor drivers and modules keep working.

!!! note "Voltage & overclocking policy"
    - **Snapdragon 695 (`a23xq`) & Google Tensor G4 (`zumapro`):** CPU/GPU
      voltage control is hardware-locked by device firmware (Tensor ACPM
      rejects margin IPC and protects the APM SRAM FV table read-only).
      Wonderful Kernel does not fake unsupported sliders; on Pixel 9 we expose
      a **read-only** factory ASV/ECT FV table reader instead.
    - **Samsung Exynos 9810 (`exynos9810`):** Supports optional live per-domain
      voltage margins (undervolting) starting at stock `0 mV` offsets in
      Wonderful Kernel Manager.

---

## Google Pixel 9 series (`zumapro`)

| Area | What it does |
|---|---|
| Upstream Android 17 (CP4A) base | Built on Linux 6.1.177 with Tensynos GKI fixes and upstream stability patches. |
| KVM / QEMU stack | Enables `vhost-net`, `vhost-vsock`, `vhost-scsi`, Transparent Huge Pages (THP), `io_uring`, seccomp cache and tunable `halt_poll_ns`. |
| iDroid & Mali-G715 tuning | Faster Mali-G715 DVFS polling/floor and `vm.max_map_count` headroom for heavy VMs and emulation. |
| Boot-only pKVM ↔ nVHE toggle | Switches between protected KVM and nVHE (needed for QEMU) by patching `boot.img` only, leaving `vendor_boot` and `dm-verity` stock. |
| Hardware charging & ODPM | Google Battery PPS bypass, wattage/voltage limits, stop thresholds and live ODPM power rail telemetry. |
| Thermal & ASV inspection | Read-only factory ASV/ECT FV table exposure and optional thermal throttling controls via Wonderful Kernel Manager. |
| Signed Wonderful protocol | ECDSA P-256 signed `build_info` and root-only `prctl` supercall, plus KernelSU-Next, SUSFS and NoMount v23. |

---

## Samsung Exynos 9810 (Note 9 / S9 / S9+)

| Area | What it does |
|---|---|
| EL2 KVM & QEMU | Full ARM64 EL2 KVM with `vhost-net`, `vhost-vsock`, THP, BPF JIT, ARMv8.2 LSE atomics and tunable `halt_poll_ns`. |
| Live undervolting & FV tables | Per-domain voltage margins and FV table access for CPU clusters, GPU, MIF and INT (defaults to stock `0 mV`). |
| GPU & thermal modes | Mali-G72 DVFS controls and selectable Exynos TMU/IPA thermal profiles. |
| Hardware charging controls | Charge bypass and current/limit controls exposed to Wonderful Kernel Manager. |
| Samsung Knox removed | Knox hypervisor, DEFEX, PROCA and FIVE switched off. |
| Signed Wonderful protocol | ECDSA P-256 signed `build_info` and root-only `prctl` supercall, plus KernelSU-Next, SUSFS and NoMount. |

---

## Samsung Galaxy A23 5G (`a23xq`)

### Performance

| Tweak | What it does |
|---|---|
| Clang -O3 build | The whole kernel is compiled with Android Clang 12 at optimization level 3. |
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
| `uh`, `RKP`, `KDP` | Knox hypervisor locking kernel memory and credentials | Blocks APatch and root from changing credentials |
| `HDM` | Knox hypervisor device manager | Depends on the hypervisor |
| `DEFEX` | Samsung's root and exec restrictions | Kills or blocks root processes |
| `PROCA`, `FIVE` | Integrity checks on every started process and file | Not useful once unlocked, adds overhead on every exec |
| Knox NCM | Enterprise per-app network connection monitoring | Not needed outside managed work phones |

Knox is already tripped permanently once the bootloader is unlocked, so Knox
apps such as Secure Folder and Samsung Pay stop working either way.
