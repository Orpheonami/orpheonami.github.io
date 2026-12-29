---
title: 'Common problems'
locale: en
order: 4
---

## The daemon says its session was replaced

Another program signed in with the same Soulseek account. The daemon does not reconnect on its own. Close the other program and restart the daemon.

## Soulseek rejects the login

Check `SLSK_USER` and `SLSK_PASS`, then restart the daemon.

## The token is refused

Use the value of `ORPHEONAMI_API_TOKEN` or a token made for that device. After ten wrong tokens in a minute, the daemon refuses that address until the minute ends.

## The client cannot reach another computer

The API listens on `127.0.0.1` by default. See [administration](/en/docs/administration/) to open it with TLS.

## Others cannot download from me

Set `ORPHEONAMI_LISTEN_PORT` and forward that TCP port from your router to the daemon's computer. Then check that the folder is listed under **Shares**.

## Downloads wait after the connection drops

That is what they should do. Without a session with Soulseek, downloads wait and go on by themselves when it comes back.

## A download failed because the disk is full

Free some space on the daemon's computer and choose **Retry**. It goes on from where it was.

## Asking for help

**Report to share**, under **Check the connection**, saves a small file with versions and check results, without your address, token or account. The debug log is different: it includes your searches, downloads and the daemon's address, so read it before sharing it.
