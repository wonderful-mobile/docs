# Upgrade

How to move to a newer Wonderful Kernel release, switch variants, update
firmware, or return to stock. First time? See [Install](install.md).

!!! warning "Galaxy A23 5G"
    Confirm the [installed Linux line and vendor](samsung-a23xq.md#compatibility). The instructions here cover public kernel-only updates on a compatible stack. The same root variant can exist on incompatible kernel lines. For 5.4 ↔ 6.1 migrations, use the [private Smart guide](samsung-a23xq.md#smart). Restoring only Boot after a full migration can leave the phone unable to start.

## Which case are you in?

| You want to | Do this |
|---|---|
| Install a newer release, **same variant** | [Flash over it](#same-variant) |
| Change root manager, or add/remove SUSFS | [Go back to stock first](#change-variant) |
| Update stock firmware (Samsung One UI / Google Pixel) | [Update firmware](#update-firmware) |
| Remove Wonderful Kernel | [Go back to stock](#go-back-to-stock) |

Check your current build in Settings → About phone → Software information (or
Android version) → **Kernel version**, or in
[Wonderful Kernel Manager](../wonderful-manager/index.md).

## Same variant {: #same-variant }

1. Download the new release of the **same variant** from your device page
   ([Pixel 9](google-zumapro.md#download),
   [Exynos 9810](samsung-exynos9810.md#download) or
   [Galaxy A23 5G](samsung-a23xq.md#download)).
2. Flash the AnyKernel3 zip:
    - **From Android (any rooted device, including Pixel 9):** use
      [Wonderful Kernel Manager](https://github.com/wonderful-mobile/wonderful_manager/releases),
      [Kernel Flasher (`v1.0.0-alpha21+allow-errors`)](https://github.com/capntrips/KernelFlasher/releases/tag/v1.0.0-alpha21%2Ballow-errors),
      or your root manager's **AnyKernel3 kernel flash** (not module install).
    - **From TWRP / OrangeFox (Samsung):** **Install** → select the zip → swipe.
3. Reboot.
4. If the release notes mention an updated root driver, update the root manager
   app too (see [Set up root](install.md#set-up-root)).

Your apps, data, root settings and modules are kept.

## Change variant {: #change-variant }

Root managers keep their own settings and modules, and flashing one directly
over another can leave the phone half-rooted.

1. In your current root manager, disable or uninstall your modules.
2. Restore your **stock boot image** (in TWRP/OrangeFox on Samsung, or via
   `fastboot flash boot boot.img && fastboot flash init_boot init_boot.img` on
   Pixel).
3. Reboot once, then uninstall the old root manager app.
4. Flash the new Wonderful Kernel variant (and patch `init_boot.img` again on
   Pixel 9).
5. Install the new manager app, then reinstall your modules.

## Update firmware {: #update-firmware }

Each kernel build matches a specific firmware / vendor generation. Updating
firmware replaces the stock boot image (and custom recovery on Samsung).

### Samsung (Galaxy A23 5G / Exynos 9810)

1. Wait until a Wonderful Kernel build supports the new firmware.
2. Enter Download mode and flash the new firmware (`BL`, `AP`, `CP` and
   **`HOME_CSC`** (use `HOME_CSC`, not `CSC`, or your data will be wiped):
    - **Odin3 (Windows):** place each file in its slot and click **Start**.
    - **odin4 (Linux):** `sudo odin4 -b BL_*.tar.md5 -a AP_*.tar.md5 -c CP_*.tar.md5 -s HOME_CSC_*.tar.md5 --reboot`
3. Re-flash TWRP/OrangeFox (plus `vbmeta.tar` on `a23xq`), take a fresh **Boot**
   backup, and flash Wonderful Kernel again.

### Google Pixel 9 series (`zumapro`)

#### Option A: A/B OTA without a PC (using Wonderful Kernel Manager `v1.0.0-alpha.3+`)

When an OTA update finishes installing to the inactive A/B slot (on the
**"Restart now"** screen, **before** rebooting), and you already have a
Wonderful Kernel zip compatible with that OTA's Android/vendor version:

1. Do **not** tap Restart yet.
2. Open **Wonderful Kernel Manager** → **System → Flash to Inactive Slot (After OTA)**
   and pick the matching Wonderful Kernel zip.
3. Optional: tap **Backup `_a`/`_b` boot partitions first** to save the OTA's
   fresh stock boot images. If you use **Disable pKVM (nVHE)**, keep the
   **Re-apply Disable pKVM (nVHE)** checkbox ticked.
4. Flash to the inactive slot and reboot. Because the OTA wrote a clean stock
   `init_boot` to the inactive slot and Wonderful Kernel builds KernelSU-Next
   into `boot`, you boot straight into the updated OTA with Wonderful Kernel and
   root, with no PC or `fastboot` required.

#### Option B: Manual stock factory image update

1. Download the new stock factory image from
   [Google Factory Images](https://developers.google.com/android/images).
2. Flash the update **without `-w`** (remove `-w` from `flash-all.sh` /
   `flash-all.bat` so userdata is preserved).
3. Extract the new `init_boot.img` from the inner `image-*.zip`, patch it in
   KernelSU / KernelSU-Next, and `fastboot flash init_boot kernelsu_patched_*.img`.
4. Flash the matching Wonderful Kernel zip using Wonderful Kernel Manager,
   Kernel Flasher, or your root manager's AnyKernel3 flasher.
5. Reboot straight to **bootloader / fastboot first**, restore the clean stock
   `init_boot.img` (`fastboot flash init_boot init_boot.img`), and then
   `fastboot reboot`.

## Go back to stock {: #go-back-to-stock }

- **Samsung after a kernel-only installation:** restore your TWRP/OrangeFox **Boot** backup, or flash stock
  `boot.img`. To remove custom recovery too, flash stock firmware with
  `HOME_CSC` in Odin3 / `odin4`.
- **Google Pixel 9:** reboot to bootloader and flash the stock `boot.img` and
  `init_boot.img` from your matching Google factory image:

  ```bash
  fastboot flash boot boot.img
  fastboot flash init_boot init_boot.img
  fastboot reboot
  ```
