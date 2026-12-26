# Root managers

A root manager built into the kernel gives apps root access and lets you
install modules. Wonderful Kernel offers three, each with or without SUSFS,
plus a version without root. Each root manager has its own app; install the
one that matches your kernel variant.

| | KernelSU-Next | SukiSU | BakaSU |
|---|---|---|---|
| Based on | KernelSU | KernelSU | KernelSU |
| Modules | Yes | Yes | Yes |
| SUSFS variant | Yes | Yes | Yes |
| Manager app | [KernelSU-Next v3.4.2](https://github.com/KernelSU-Next/KernelSU-Next/releases/tag/v3.4.2) | [SukiSU-Nova v3.0.0](https://github.com/SukiSU-Nova/SukiSU-Nova/releases/tag/v3.0.0) | [BakaSU v1.0.0](https://github.com/Baka-SU/BakaSU/releases/tag/v1.0.0) |

Not sure? Pick **KernelSU-Next** without SUSFS. If you don't need root, pick
**Vanilla**; you can still root it later with APatch.

!!! note "Why non-GKI kernels do not ship official KernelSU"
    [KernelSU](https://github.com/tiann/KernelSU) dropped support for non-GKI
    and GKI 1.0 kernels (Linux older than 5.10). Wonderful Kernel for the
    Galaxy A23 5G (Linux 5.4) and Exynos 9810 (Linux 4.9) therefore use
    KernelSU forks that still support non-GKI kernels. On Google Pixel 9
    (Linux 6.1 GKI), you can patch `init_boot.img` with either KernelSU or
    KernelSU-Next before flashing Wonderful Kernel.

## KernelSU-Next {: #kernelsu-next }

![KernelSU-Next logo](../assets/logos/kernelsu-next.webp){ width="56" }

A KernelSU fork with extra module features. We use its `legacy` branch, which
is the one for non-GKI kernels.

KernelSU-Next only ships SUSFS for GKI 2.0 kernels (Linux 5.10 and newer).
For the KernelSU-Next-SUSFS variant we add the SUSFS support to the `legacy`
driver ourselves, ported from sidex15's
[`legacy-susfs-v2`](https://github.com/sidex15/KernelSU-Next/tree/legacy-susfs-v2)
branch. It has no app of its own: use the KernelSU-Next manager.

!!! warning "Use the matching manager version"
    The KernelSU-Next manager only works fully when it matches the kernel's
    internal interface version. A mismatch shows **"Kernel update required"**
    or a "manager version too low" warning, and hides the Superuser and Module
    pages.

    Both KernelSU-Next variants need manager
    [v3.4.2](https://github.com/KernelSU-Next/KernelSU-Next/releases/tag/v3.4.2).
    The installer also prints the right version when you flash.

## SukiSU {: #sukisu }

![SukiSU logo](../assets/logos/sukisu.svg){ width="140" }

A KernelSU fork with SUSFS built in (formerly SukiSU-Ultra, now
[SukiSU-Nova](https://github.com/SukiSU-Nova/SukiSU-Nova)). Offered as an
**experimental** variant on Exynos 9810 and Galaxy A23 5G.
Use [SukiSU-Nova v3.0.0](https://github.com/SukiSU-Nova/SukiSU-Nova/releases/tag/v3.0.0)
(UAPI v6).

!!! note "Linux 4.9 / 5.4 feature limits in SukiSU-Nova"
    On non-GKI kernels (Exynos 9810 Linux 4.9 and Galaxy A23 5G Linux 5.4),
    **Hide SELinux modifications** is disabled upstream below Linux 5.10 and
    **AVC log spoofing** is not implemented in SukiSU-Nova `v3.0.0`. If you
    need those toggles on Linux 5.4 / 4.9, use **KernelSU-Next**.

## BakaSU {: #bakasu }

![BakaSU logo](../assets/logos/bakasu.svg){ width="140" }

A KernelSU fork with SUSFS built in ([Baka-SU/BakaSU](https://github.com/Baka-SU/BakaSU)).
Without SUSFS, BakaSU handles boot scripts, setuid and safe mode itself, so it
needs fewer kernel hooks than the others. Offered as an **experimental**
variant on Exynos 9810 and Galaxy A23 5G. Use
[BakaSU v1.0.0](https://github.com/Baka-SU/BakaSU/releases/tag/v1.0.0)
(UAPI v7).

## SUSFS {: #susfs }

![SUSFS logo](../assets/logos/susfs.webp){ width="56" }

[SUSFS](https://gitlab.com/simonpunk/susfs4ksu) hides root, mounts and
modified files from apps that refuse to run on rooted phones. Every root
manager above has a SUSFS variant. Configure it with the
[SUSFS module](https://github.com/sidex15/susfs4ksu-module/releases), installed
from your root manager.

SUSFS changes many parts of the kernel. Only use it if you need it.

---

Logos belong to their projects. The BakaSU logo is by
[OukaroMF](https://github.com/OukaroMF), licensed
[CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/), and is
shown unmodified.
