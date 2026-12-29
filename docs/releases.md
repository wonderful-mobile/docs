# Releases and known issues

## Public downloads

The dates below use UTC. Check the device guide for supported firmware and installation steps before choosing a file.

| Project | Released 23 December 2026 | Highlights and limits |
|---|---|---|
| [Galaxy A23 5G](wonderful-kernel/samsung-a23xq.md#compatibility) | [0.9.0 Beta](https://github.com/wonderful-mobile/android_kernel_samsung_a23xq/releases/tag/v0.9.0) | Linux 5.4.254, signed build information and NoMount. SukiSU and BakaSU are experimental. Requires the original compatible vendor stack. |
| [Galaxy Note 9, S9 and S9+](wonderful-kernel/samsung-exynos9810.md) | [1.0.0-beta1](https://github.com/wonderful-mobile/android_kernel_samsung_exynos9810/releases/tag/v1.0.0-beta1) | Linux 4.9.337 for Exynos One UI ports. Match your exact model. The published ZIPs cover F models. |
| [Pixel 9 series](wonderful-kernel/google-zumapro.md) | [1.0.0-beta1](https://github.com/wonderful-mobile/android_kernel_google_zumapro/releases/tag/v1.0.0-beta1) | Linux 6.1.177 for Tensor G4. Check the firmware and active slot before updating. |
| [Kernel Manager](wonderful-manager/index.md) | [1.0.0-beta1](https://github.com/wonderful-mobile/wonderful_manager/releases/tag/v1.0.0-beta1) | First beta signed with the release key. Updating from a debug-signed alpha requires a clean install. Back up your settings first. |

Earlier [A23 releases](https://github.com/wonderful-mobile/android_kernel_samsung_a23xq/releases) and [Manager alphas](https://github.com/wonderful-mobile/wonderful_manager/releases) remain on GitHub. Check each version’s own installation notes.

## In testing {: #testing }

- **A23 0.9.5 Beta, Linux 5.4.254** uses rebuilt vendor modules. The paired images booted on one SM-A236E. Only file-backed tests have exercised the new Beta installer.
- **A23 0.9.5 Experimental, Linux 6.1.145** passed a boot-only update and warm restart. Earlier resets remain unexplained. Cold startup on this build, NFC transactions, cellular data and camera capture still need verification. [Compatibility and recovery](wonderful-kernel/samsung-a23xq.md#smart)
- **Manager 1.0.0-beta2** separates Benchmarks & FPS from Monitor & RAM Cleaner and adds memory pressure readings and A23 profile controls. [Testing notes](wonderful-manager/index.md#beta2)

These test packages are private. A source commit or experimental branch does not imply a public release.

## Verify a download {: #checksums }

Compare the entire SHA-256 digest against the matching file in the official GitHub release or the download wizard. For example, replace `FILE.zip` with your exact filename.

```bash
sha256sum FILE.zip
```

On macOS run `shasum -a 256 FILE.zip`. On Windows use `Get-FileHash .\FILE.zip -Algorithm SHA256` in PowerShell. The same commands work for an APK. If the digest differs, discard the file. A matching digest confirms the file contents only. Check hardware and firmware compatibility separately.
