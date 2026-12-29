# Contributing to the Orpheonami website

Thanks for your interest. This repository is the website only; the software lives in the [client](https://github.com/Orpheonami/Orpheonami-Client) and [daemon](https://github.com/Orpheonami/Orpheonami-Demon) repositories.

## Before you start

- Everyone taking part is expected to follow the [Code of Conduct](CODE_OF_CONDUCT.md).
- **Open an issue first** for anything bigger than a small fix (a new page or section, a change to the look).
- **Security problems:** do not open a public issue. Follow the [security policy](SECURITY.md).
- **Reporting a bug:** say which page and language, what you expected and what happened, plus your browser, window size and theme.
- By contributing you agree that your work is licensed as the README's [License](README.md#license) section says: code under AGPL-3.0-or-later, texts and artwork under CC BY-SA 4.0.

## Setting up

The [README](README.md) lists the required versions and commands. Run `pnpm verify` before opening a pull request.

## What a good change looks like

- **English and Spanish stay in sync.** Every text exists in both.
- **Only what works is announced.** Do not present unfinished software features as available.
- **Accessibility is part of "done".** WCAG 2.2 AA is the target: keyboard use, visible focus, contrast in light and dark, and no horizontal scrolling on narrow windows.
- **No third-party requests.** No analytics, external fonts, trackers or payment scripts.
- **Only material you have the right to share.** Say where a new font, image or icon comes from and under which license, before adding it.
- **Keep it simple.** Keep direct dependency versions exact and preserve `pnpm-lock.yaml`.

## Branches, commits and pull requests

- One branch per change, cut from an up-to-date `main` and named `type/topic`. Nothing goes straight to `main`.
- Commit messages in English, in the form `type(scope): verb ...` with a lowercase verb in the imperative. No trailers or tool attributions.
- A pull request says what changed and why and how you tested it; for visible changes, add a screenshot in light and dark. It is merged with "Squash and merge" once the checks are green.

## Continuous integration

The checks run on the project's own runner. Pull requests from forks are skipped there so untrusted code never runs on it; to get the checks, a maintainer brings the change onto a branch in this repository.
