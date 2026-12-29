---
title: 'Install the client and connect'
locale: en
order: 2
---

[Install the daemon](/en/docs/install-daemon/) first and leave it running. The client never starts or stops it.

## Install the client

The first beta is not out yet. It will come in three packages for 64-bit computers:

- **AppImage**, for Linux systems from 2022 on, such as Ubuntu 22.04, Debian 12 or Fedora 36. Make the file executable and open it.
- **Flatpak**, for any Linux with Flathub, where the rest of what it needs comes from. Install it with `flatpak install --user` and the name of the file.
- **Installer for Windows** 10 and 11. It is not signed, so SmartScreen warns about an unknown publisher. Check the file first, then choose **More info** and **Run anyway**.

Each package will be published with its SHA-256 sum, in `SHA256SUMS`. It must match the sum of the file you have:

```sh
sha256sum --ignore-missing -c SHA256SUMS
```

On Windows, in PowerShell:

```powershell
Get-FileHash .\Orpheonami-*-setup.exe
```

To update, install the new package over the old one, or replace the AppImage. Settings and connections stay. Uninstalling leaves them too: use **Forget this connection** first if you want the token gone.

## Connect

Open **Connection** in the client and choose **Guide me through setup**.

1. Choose where the daemon runs. A client on Windows can use a daemon on Linux.
2. Enter the address. Plain HTTP is accepted only for your own computer, such as `127.0.0.1:7600`, or the local end of a tunnel. For another computer, use an HTTPS address.
3. Enter the API token. Your Soulseek password stays with the daemon. Select **Remember on this computer** if you want to keep the connection.
4. Choose **Connect**. If you are asked to trust a certificate, compare the whole SHA-256 fingerprint with the one the daemon wrote in its log. Cancel if they differ.
5. The summary shows whether the daemon is connected to Soulseek.

The remembered token goes to the system keyring, or to the Credential Manager on Windows. The Flatpak keeps it in an encrypted file of its own. Where there is no keyring, it goes to a private file.

## If it does not connect

**Check the connection** goes through the address, access, API version, the Soulseek session and the listening port, and says what to do about each problem. See also [common problems](/en/docs/troubleshooting/).
