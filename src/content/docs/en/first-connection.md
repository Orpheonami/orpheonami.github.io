---
title: 'First connection'
locale: en
order: 2
---

[Install the daemon](/en/docs/install-daemon/) first and leave it running. The client never starts or stops it.

Open **Connection** in the client and choose **Guide me through setup**.

1. Choose where the daemon runs. A client on Windows can use a daemon on Linux.
2. Enter the address. Plain HTTP is accepted only for your own computer, such as `127.0.0.1:7600`, or the local end of a tunnel. For another computer, use an HTTPS address.
3. Enter the API token. Your Soulseek password stays with the daemon. Select **Remember on this computer** if you want to keep the connection.
4. Choose **Connect**. If you are asked to trust a certificate, compare the whole SHA-256 fingerprint with the one the daemon wrote in its log. Cancel if they differ.
5. The summary shows whether the daemon is connected to Soulseek.

The remembered token goes to the system keyring when there is one, and to a private file otherwise.

## If it does not connect

**Check the connection** goes through the address, access, API version, the Soulseek session and the listening port, and says what to do about each problem. See also [common problems](/en/docs/troubleshooting/).
