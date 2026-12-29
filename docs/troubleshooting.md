# Troubleshooting

## Phone keeps restarting {: #a23-recovery }

Stop retrying the installation. Keep a copy of the recovery log and any available crash logs before another reboot. Identify which partitions changed and choose the matching recovery path.

| Last action | Recovery path |
|---|---|
| Ordinary kernel ZIP on Samsung | Return to recovery and restore the original Boot backup from that same firmware. See [recovery key combinations](wonderful-kernel/install.md#if-the-phone-does-not-boot). |
| Private A23 Smart update or migration | Use [Restore Previous](wonderful-kernel/samsung-a23xq.md#smart) in the verified TWRP with decrypted Data and the original backup storage. A complete migration needs all four matching partitions. |
| Pixel boot or init_boot change | Use the matching stock images from the factory build and check the active slot. See [Pixel recovery](wonderful-kernel/install.md#if-the-phone-does-not-boot). |

If the installer reports a hash mismatch, missing receipt, failed write or failed rollback, keep the phone in recovery. Preserve the backups and log. Do not wipe Data, mix images from different builds or repeat a failed write.

## Recovery cannot find a backup

Confirm that Data is decrypted and the same SD card or USB storage is mounted. Smart backups need both the saved partition files and the history under `/data/adb`. A normal TWRP Boot backup has no Smart history. If the index is missing, locate the complete matching off-device backup before proceeding.

## Android boots but hardware is missing

If Wi-Fi, mobile data, graphics or the camera stopped working after an A23 change, compare the last known working build and the vendor set. The Linux version alone cannot confirm driver compatibility. Disable automatic tuning and return to the matching set. Include the exact model, firmware, ZIP filename, affected feature and log excerpt in a report.

## Root or Manager controls are missing

Check the flashed variant. Vanilla has no built-in root. For other variants use the [matching root manager](wonderful-kernel/root-managers.md) and check its grant for Wonderful Kernel Manager. Check that Shizuku is running if you use it. ADB-mode Shizuku offers fewer controls than root. [Access levels](wonderful-manager/index.md#stock-and-third-party-kernels)

## Kernel version is unavailable

Use `adb shell uname -r` to check the Linux release and `adb shell uname -v` for build information. A23 6.1 preserves the Android release string for module compatibility. If the vendor history is unknown, pause the installation.

## Reporting a problem

Capture the recovery log from TWRP or use `adb pull /tmp/recovery.log` while recovery is running. Save available logs from `/sys/fs/pstore` if recovery permits access. Remove serial numbers, account details and other personal data before sharing a short excerpt. Never upload a partition backup, signing key or private vendor image.
