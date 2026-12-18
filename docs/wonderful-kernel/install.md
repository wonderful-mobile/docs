# Install

First-time bootloader unlock and flashing guides for every supported Wonderful
Kernel device. Already running Wonderful Kernel? See [Upgrade](upgrade.md).

Jump straight to your phone:

- [Google Pixel 9 series (`zumapro`)](#google-pixel-9)
- [Samsung Galaxy Note 9 / S9 / S9+ (`exynos9810`)](#samsung-exynos-9810)
- [Samsung Galaxy A23 5G (`a23xq`)](#samsung-galaxy-a23-5g)

!!! danger "Read first"
    Unlocking the bootloader **erases all user data** on your phone. Back up
    photos, chats and keys before you start. On Samsung phones, unlocking also
    trips Samsung Knox permanently (Samsung Pay and Secure Folder stop working).
    You are responsible for your device.

## Flashing tools {: #flashing-tools }

| Platform / Computer | Tool | Used for | Notes |
|---|---|---|---|
| Windows (Samsung) | [Odin3](https://samfw.com/blog/download-odin-all-version) | Galaxy A23 5G, Exynos 9810 | Install the [Samsung USB driver](https://developer.samsung.com/android-usb-driver) first |
| Linux (Samsung) | [odin4](https://github.com/Llucs/odin4) or [Heimdall](https://git.sr.ht/~grimler/Heimdall) | Galaxy A23 5G, Exynos 9810 | Run with `sudo` |
| macOS / ChromeOS / browser (Samsung) | [Odin Web](https://samfw.com/Odinweb) | Galaxy A23 5G, Exynos 9810 | Chromium-based browser; untested on all models |
| Windows / Linux / macOS (Pixel) | [Android SDK Platform Tools (`adb` / `fastboot`)](https://developer.android.com/tools/releases/platform-tools) | Google Pixel 9 series | On Windows, also install the [Google USB Driver](https://developer.android.com/studio/run/win-usb) |

---

## Google Pixel 9 series (`zumapro`) {: #google-pixel-9 }

Pixel 9 devices use an A/B GKI boot layout (`init_boot` + `boot` + `vendor_boot`).
You root your stock `init_boot.img` first using KernelSU or KernelSU-Next, then
flash the Wonderful Kernel AnyKernel3 zip from Android.

!!! note "ROM compatibility"
    Optimized for **stock Google Pixel ROM**. Custom AOSP ROMs may work, but are
    not guaranteed.

### 1. Unlock the bootloader

1. Back up all data on the phone — unlocking performs a factory reset.
2. Enable **Developer options** (Settings → About phone → tap **Build number**
   seven times), then turn on **OEM unlocking** and **USB debugging**.
3. Follow the official Android bootloader unlocking guide:
   [Locking/Unlocking the Bootloader (source.android.com)](https://source.android.com/docs/core/architecture/bootloader/locking_unlocking).
   In short, reboot to bootloader (`adb reboot bootloader`), run
   `fastboot flashing unlock`, and confirm with the volume/power buttons.

### 2. Extract your stock `init_boot.img`

1. Check your exact build number in Settings → About phone → **Build number**.
2. Download the matching stock factory firmware for your Pixel model from
   [Google Factory Images for Nexus and Pixel Devices](https://developers.google.com/android/images).
3. Extract the downloaded firmware `.zip`.
4. Inside the extracted folder, locate and extract **`image-<codename>-<build>.zip`**.
5. Inside that inner zip you will find **`init_boot.img`**. Copy it to your
   phone's internal storage and keep a clean backup copy on your computer.

### 3. Patch and flash `init_boot.img` for root

1. Install a KernelSU manager app on your phone:
    - [KernelSU-Next](https://github.com/KernelSU-Next/KernelSU-Next/releases) (recommended for Wonderful Kernel), or
    - [KernelSU](https://github.com/tiann/KernelSU/releases).
2. Open the manager app and use its built-in patcher (**Install → Select and
   Patch a File**) to patch your stock `init_boot.img`.
3. Copy the output image (`kernelsu_patched_*.img`) from the phone's `Download`
   folder to your computer.
4. Reboot into bootloader mode (`adb reboot bootloader`) and flash the patched
   `init_boot`:

    ```bash
    fastboot flash init_boot kernelsu_patched_whatever.img
    fastboot reboot
    ```

5. Once booted into Android, open your root manager to confirm root is active.

### 4. Flash Wonderful Kernel

Download the Wonderful Kernel `zumapro` AnyKernel3 zip from the
[Pixel 9 device page](google-zumapro.md#download), then flash it using **any
one** of these methods:

- **[Wonderful Kernel Manager](https://github.com/wonderful-mobile/wonderful_manager/releases/latest):**
  open the built-in kernel flasher, select the Wonderful zip and flash.
- **[Kernel Flasher (`v1.0.0-alpha21+allow-errors`)](https://github.com/capntrips/KernelFlasher/releases/tag/v1.0.0-alpha21%2Ballow-errors):**
  back up your active slot's boot image first, then choose **Flash AK3 Zip** and
  pick the Wonderful zip.
- **Inside your root manager (AnyKernel3 flash):** use the manager's built-in
  **AnyKernel3 / kernel flash** option.

!!! warning "Do NOT install the kernel zip as a module"
    If flashing inside KernelSU or KernelSU-Next, use the **AnyKernel3 kernel
    flash** action — **never** install a kernel `.zip` from the Modules tab.

### 5. Reboot to bootloader and restore stock `init_boot.img`

**Important:** right after flashing the Wonderful Kernel zip, **reboot into
fastboot / bootloader FIRST** instead of booting straight to Android (for
example via your flasher's **Reboot to Bootloader** option, `adb reboot
bootloader`, or holding **Power + Volume Down** while rebooting).

Because Wonderful Kernel already has KernelSU-Next built into the kernel,
restore the clean stock `init_boot.img` you saved in step 2 from your PC:

```bash
fastboot flash init_boot init_boot.img
fastboot reboot
```

Once Android boots, you are good to go. Check Settings → About phone → **Android
version → Kernel version** (or open Wonderful Kernel Manager) to verify
`Wonderful` and the signed build badge.

---

## Samsung Exynos 9810 (Note 9 / S9 / S9+) {: #samsung-exynos-9810 }

Applies to Exynos 9810 models (**Galaxy Note 9 `SM-N960F/N`**, **Galaxy S9
`SM-G960F/N`** and **Galaxy S9+ `SM-G965F/N`**).

!!! warning "One UI port ROMs recommended — stock / AOSP may bootloop"
    Wonderful Kernel for Exynos 9810 is optimized for **One UI port ROMs**.
    **Stock One UI and AOSP ROMs may not work or may bootloop** — you have been
    warned. Always take a TWRP backup of your Boot partition first.

### 1. Unlock the bootloader

1. Back up all data — unlocking wipes the phone and trips Knox permanently.
2. Follow the Exynos 9810 / Note 9 bootloader unlock video guide:
   [How to unlock bootloader on Note 9 / Exynos 9810 (YouTube)](https://www.youtube.com/watch?v=3TIhxSPJWZ0).
3. In brief: enable **Developer options** (tap **Build number** seven times),
   enable **OEM unlocking**, accept the factory reset prompt, and complete
   initial setup once the phone reboots.

### 2. Enter Download mode

1. Power the phone completely off.
2. Hold **Volume Down + Bixby** together while plugging the USB cable into
   your computer.
3. At the turquoise warning screen, press **Volume Up** once to enter Download
   mode.

### 3. Flash TWRP

Choose the right TWRP `.tar` for your ROM:

- **One UI Ports (recommended):** check your ROM's forum thread for its required
  TWRP build — most Exynos 9810 One UI ports use the recommended TWRP builds in
  [this Google Drive folder](https://drive.google.com/drive/folders/1uh5HX2dMB3bgLv2UY_kJoRZXqP8Qlt73).
- **Stock One UI / general use:** download official TWRP `.tar` from
  [twrp.me (Samsung)](https://twrp.me/Devices/Samsung/)
  ([Note 9 `crownlte`](https://twrp.me/samsung/samsunggalaxynote9.html),
  [S9 `starlte`](https://twrp.me/samsung/samsunggalaxys9.html),
  [S9+ `star2lte`](https://twrp.me/samsung/samsunggalaxys9plus.html)).

Flash the `.tar` without auto-rebooting:

- **Odin3 (Windows):** place the TWRP `.tar` in the **AP** or **BL** slot,
  uncheck **Auto Reboot** in **Options**, and click **Start**.
- **odin4 (Linux):** `sudo odin4 -a twrp.tar` (or `-b twrp.tar` for the BL slot).

When flashing passes, hold **Volume Down + Power** until the screen turns black,
then immediately switch to holding **Volume Up + Bixby + Power** to boot
straight into TWRP.

### 4. Install ROM (optional), back up Boot and flash Wonderful Kernel

1. If you are installing a **custom ROM or One UI port**, flash it in TWRP
   first according to that ROM's instructions.
2. In TWRP, go to **Backup**, check **Boot**, and swipe. Copy `TWRP/BACKUPS/`
   to your computer so you can restore the stock kernel if needed.
3. Download the Wonderful Kernel zip from the
   [Exynos 9810 device page](samsung-exynos9810.md#download) and copy it to the
   phone (or use **Advanced → ADB Sideload**).
4. In TWRP, go to **Install**, select the Wonderful Kernel zip and swipe to
   flash, then choose **Reboot → System**.
5. Install the matching root manager app (see [Step 6: Set up root](#set-up-root))
   and [Wonderful Kernel Manager](https://github.com/wonderful-mobile/wonderful_manager/releases/latest).

---

## Samsung Galaxy A23 5G (`a23xq`) {: #samsung-galaxy-a23-5g }

Applies to **SM-A236B, SM-A236E** and other unlockable `a23xq` models running
**stock One UI 6, GSIs or One UI ports**. Download your matching stock firmware
from [samfw.com](https://samfw.com/) before starting so you can always recover.

### 1. Unlock the bootloader

Video walkthrough:
[How to unlock bootloader on Samsung Galaxy A23 5G (YouTube)](https://www.youtube.com/watch?v=NT7iBvTlRMk).

1. **Remove your screen lock first** (recommended): Settings → Lock screen →
   Screen lock type → **None**.
2. If Settings → Developer options shows **OEM unlocking**, turn it on.
   (To show Developer options: Settings → About phone → Software information →
   tap **Build number** seven times.)

    ![Settings, with About phone at the bottom](images/install/01-settings-about-phone.webp){ width="220" loading="lazy" }
    ![About phone, with Software information](images/install/02-about-phone.webp){ width="220" loading="lazy" }
    ![Software information after tapping Build number: Developer mode has been turned on](images/install/03-build-number.webp){ width="220" loading="lazy" }
    ![Developer options now shows at the bottom of Settings](images/install/04-developer-options.webp){ width="220" loading="lazy" }

    On recent firmware **OEM unlocking** may not be listed at all — use
    Maintenance mode below.
3. On recent firmware, turn on **Maintenance mode**: Settings → **Device care**
   → **Maintenance mode** → Turn on, and wait for the phone to restart into
   Maintenance mode.

    ![Device care, with Maintenance mode under Additional care](images/install/05-device-care.webp){ width="220" loading="lazy" }
    ![Maintenance mode screen with the Turn on button](images/install/06-maintenance-mode.webp){ width="220" loading="lazy" }

4. Restart the phone while holding **Volume Up + Volume Down** with the USB
   cable connected to a **computer** (not a wall charger) to enter Download
   mode.
5. Unlock confirmation:
    - **If a bootloader unlock message appears:** hold **Volume Up** for 5–7
      seconds until the confirmation prompt shows, then press **Volume Up** to
      confirm.
    - **If you see a blank blue screen:** hold **Volume Up** for 5–7 seconds
      until the screen flashes, then press **Volume Up** once more to confirm.

The phone erases itself and reboots. On some firmware the screen stays black
after the Samsung logo — that is the unlocked-bootloader warning screen; press
**Power** to continue. Complete the initial setup wizard before flashing
recovery.

### 2. Prepare recovery and `vbmeta.tar`

You need **both** a custom recovery `.tar` and a disabled `vbmeta.tar`:

1. **Download a custom recovery** for `a23xq`:
    - **[Official TWRP](https://twrp.me/samsung/samsunggalaxya23xq.html)** (download the `.tar` directly), or
    - **[OrangeFox Recovery](https://orangefox.download/device/69396590902e7d0208fec47e)** (extract the downloaded `.zip` — the Odin-flashable recovery `.tar` file is inside the `.zip`).
2. **Download `vbmeta.img`** from
   [Galaxy6375 Telegram (`vbmeta.img`)](https://t.me/Galaxy6375_chat/600) and
   pack it into **`vbmeta.tar`** (video tutorial:
   [how to make `vbmeta.tar`](https://t.me/Galaxy6375_chat/16022)):

    - **Windows (7-Zip):**
        1. Install [7-Zip](https://www.7-zip.org/) if you do not have it yet.
        2. Right-click `vbmeta.img` (on Windows 11, click **Show more options** first).
        3. Choose **7-Zip → Add to archive...**
        4. Set **Archive format** to `tar` and set the tar/compression format to **`GNU`**.
        5. Click **OK** — this creates `vbmeta.tar`.
    - **Linux:**

        ```bash
        tar --format=gnu -cvf vbmeta.tar vbmeta.img
        ```

    - **macOS:**
        With GNU `tar` via Homebrew (`brew install gnu-tar`, recommended so Odin
        receives an exact GNU tar header):

        ```bash
        gtar --format=gnu -cvf vbmeta.tar vbmeta.img
        ```

        Or using macOS's built-in BSD `tar` (with `COPYFILE_DISABLE=1` so no
        `._vbmeta.img` AppleDouble metadata file is added):

        ```bash
        COPYFILE_DISABLE=1 tar --format ustar -cvf vbmeta.tar vbmeta.img
        ```

### 3. Flash recovery and `vbmeta.tar`

1. Power off the phone, then hold **Volume Up + Volume Down** while plugging it
   into your computer to enter Download mode.
2. Press **Volume Up** at the warning screen (even if the screen is blank blue)
   until you see the Download mode screen with the barcode and Knox status.
3. Flash both files **without auto-rebooting** (see [Flashing tools](#flashing-tools)):
    - **Odin3 (Windows):**
        - Put the TWRP or OrangeFox `.tar` in the **AP** slot.
        - Put `vbmeta.tar` in the **BL** or **CP** slot.
        - Uncheck **Auto Reboot** in the **Options** tab, then click **Start**.
    - **odin4 (Linux):**

        ```bash
        sudo odin4 -a recovery.tar -c vbmeta.tar
        ```

        (Replace `-c` with `-b` to use the BL slot; `odin4` does not reboot
        unless `--reboot` is passed.)
    - **Heimdall (Linux):** extract `recovery.img` from the recovery `.tar`,
      then run:

        ```bash
        sudo heimdall flash --RECOVERY recovery.img --VBMETA vbmeta.img --no-reboot
        ```

4. When flashing succeeds (**PASS** in Odin3), hold **Volume Down + Power**
   until the screen goes dark, then immediately hold **Volume Up + Power** to
   boot straight into TWRP / OrangeFox. If the phone boots into Android first,
   stock recovery is restored and you must repeat this step.

### 4. Back up Boot and flash Wonderful Kernel

1. In TWRP or OrangeFox, go to **Backup**, select **Boot**, and swipe. Copy
   the backup folder to your computer so you can return to stock at any time.
2. Download the Wonderful Kernel zip from the
   [Galaxy A23 5G device page](samsung-a23xq.md#download) and copy it to your
   phone (or use **ADB Sideload**).
3. Go to **Install**, select the Wonderful Kernel zip, swipe to flash, and
   choose **Reboot → System**.

The zip only replaces the kernel. Your apps, data and the rest of the boot
image stay intact.

---

## Set up root (root variants only) {: #set-up-root }

Install the root manager app matching the variant you flashed:

| Variant | Manager app |
|---|---|
| KernelSU-Next, KernelSU-Next-SUSFS | [KernelSU-Next v3.4.2](https://github.com/KernelSU-Next/KernelSU-Next/releases/tag/v3.4.2) |
| SukiSU, SukiSU-SUSFS | [SukiSU releases](https://github.com/SukiSU-Nova/SukiSU-Nova/releases) |
| BakaSU, BakaSU-SUSFS | [BakaSU releases](https://github.com/Baka-SU/BakaSU/releases) |

For any SUSFS variant, also install the
[SUSFS module](https://github.com/sidex15/susfs4ksu-module/releases) from your
root manager.

Optional: install
[Wonderful Kernel Manager](https://github.com/wonderful-mobile/wonderful_manager/releases/latest)
(full signed kernel control on Pixel 9 and Exynos 9810; Superuser / root tuning
mode on Galaxy A23 5G).

## Check that it worked

Go to Settings → About phone → Software information (or Android version) →
**Kernel version** and check that it contains `Wonderful` / `wonderful`.

## If the phone does not boot

- **Samsung (A23 5G / Exynos 9810):** hold **Volume Down + Power** to force a
  restart, then boot back into TWRP/OrangeFox (**Volume Up + Power** on A23 5G;
  **Volume Up + Bixby + Power** on Exynos 9810) and restore your **Boot**
  backup or flash stock `boot.img`.
- **Google Pixel 9 series:** hold **Power + Volume Down** to enter Bootloader
  mode and flash back your stock `boot.img` and `init_boot.img` from Google's
  factory image (`fastboot flash boot boot.img && fastboot flash init_boot init_boot.img`).
- Need help? Ask in the [Telegram chat](https://t.me/wonderful_mobile_chat)
  with your device model, firmware build and kernel variant.

## Already rooted? Flash from an app

If your phone is already rooted (KernelSU, KernelSU-Next, Magisk or APatch),
you can flash AnyKernel3 zips directly from Android using
[Wonderful Kernel Manager](https://github.com/wonderful-mobile/wonderful_manager/releases/latest)
or [Kernel Flasher (`v1.0.0-alpha21+allow-errors`)](https://github.com/capntrips/KernelFlasher/releases/tag/v1.0.0-alpha21%2Ballow-errors).
Back up your stock boot image before flashing.
