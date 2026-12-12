---
title: "Privacy policy"
description: "How A1 MCP servers handle your data: everything runs locally on your device, OAuth tokens never leave it, and A1 has no access to your accounts or content."
# Стрелок «назад — вперёд» внизу страницы нет: политика не входит в документацию серверов.
prev: false
next: false
---

Effective date: 12 December 2026. [Русская версия](/privacy/).

This policy covers the open-source MCP servers published by A1 (the [A1-x-Tech](https://github.com/A1-x-Tech) organization on GitHub and the corresponding npm packages) and the a1x.tech website. The short version: A1 servers run entirely on your device, your credentials and your content never pass through A1 infrastructure, and A1 has no access to your accounts.

## How A1 MCP servers work

Every A1 MCP server is an open-source program that you install and run locally — inside your AI client (Claude, Cursor, Codex and others). The server talks directly from your device to the platform API you connect it to (Google, Yandex, Avito, VK, Shopify or Yango). There is no A1 backend in this path: no proxy, no relay, no server-side storage. What the server does is visible in its source code.

## Google user data

Servers of the `mcp-google-*` line access Google user data through official Google APIs, with your explicit OAuth consent, and only within the scopes you approve — for example calendar events, tasks, contacts, form responses, the content of spreadsheets, documents or presentations, Tag Manager containers (tags, triggers, variables and versions), depending on the server you install.

- **What is accessed.** Only the data needed to execute the request you make in your AI client, at the moment you make it. Servers request the minimum OAuth scopes their tools need; the scopes are listed in each server's README.
- **How it is used.** Solely to perform your requests. Data returned by a tool becomes part of your conversation with the AI assistant you connected the server to — that assistant is chosen and configured by you and is governed by its own privacy terms. A1 does not see this data.
- **Where it is stored.** OAuth tokens are stored in a local file in your user profile, readable only by your account. Google content itself is not persisted by the server; it exists only in memory while a request is being processed and in your AI client's conversation. The only exception is a file you explicitly ask a tool to export or download: it is saved to the path you specify on your device.
- **What is shared.** Nothing. A1 does not receive, store, transfer, sell or share your Google user data. Human beings at A1 cannot read it — technically there is no channel through which it could reach us.
- **AI/ML training.** A1 does not use any data obtained through Google APIs to develop, improve or train generalized artificial intelligence or machine learning models.
- **Limited Use.** A1's use and transfer to any other app of information received from Google APIs will adhere to the [Google API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy), including the Limited Use requirements.

## How we protect your data

OAuth tokens and the content of your Google account are sensitive data. A1 servers protect them with the following mechanisms, each of which can be verified in the open source code.

- **Encryption in transit.** Every request goes over HTTPS (TLS) directly from your device to Google endpoints (`accounts.google.com`, `oauth2.googleapis.com`, `*.googleapis.com`). Unencrypted connections are not used, and there are no intermediate servers.
- **Secure sign-in.** Sign-in uses the OAuth 2.0 authorization code flow with PKCE (S256) and a random one-time `state` value. The authorization response is accepted only by a one-time listener on the loopback address `127.0.0.1` of your own device and only when `state` matches, which protects the flow from code interception and forged callbacks. You enter your password only on Google's own pages; A1 servers never see it.
- **Token storage.** OAuth tokens are kept only on your device, in a file that only your operating system account can read or write (permissions `0600` in a `0700` directory; on Windows, the per-user profile ACL). The file is written atomically and created with these permissions from the start, so a token is never readable by other users, even momentarily. Tokens are never sent to A1 and are never included in telemetry. Encryption at rest is provided by your operating system; we recommend enabling full-disk encryption (FileVault, BitLocker or LUKS).
- **Least privilege.** Each server requests only the OAuth scopes its tools need, and reads or changes Google data only when you make a request in your AI client.
- **Data minimisation.** Google content is processed in memory for the duration of a request and is not stored by the server, except for files you explicitly ask a tool to export to a path you choose.
- **No central storage.** A1 operates no servers that receive Google user data, so there is no central database that could be breached. A1 personnel have no access to your tokens or your data.
- **Security reports and incidents.** The source code is public for review. Report suspected vulnerabilities to [support@a1x.tech](mailto:support@a1x.tech). A confirmed vulnerability is fixed in a new release; if it could have exposed user data, we disclose it in a security advisory in the affected GitHub repository and in the release notes, with the steps users should take, such as updating and revoking access.

## Data of other platforms

Servers for Yandex, Avito, VK, Shopify and Yango follow the same principles: API credentials live only on your device, requests go directly to the platform, and A1 has no access to your accounts or data.

## Revoking access and deleting data

You stay in control at all times:

- disconnect a server in your AI client — it stops running entirely;
- revoke a server's Google access at [myaccount.google.com/permissions](https://myaccount.google.com/permissions) (or the equivalent page of the platform), or use the server's logout tool where available — it deletes the local token file. The Google servers' logout does not revoke access at Google: Google revokes access for all servers signed in through the same app at once, so use the permissions page for that;
- delete the local configuration files of a server at any time — they are plain files in your user profile.

Since A1 stores nothing, there is nothing else to delete on our side.

## Anonymous usage telemetry

A1 servers send anonymous technical events (server start, tool name called) to count active installations and understand which tools matter. An event carries only impersonal fields: a random installation id, package version, the AI client's name and version, the Node.js version and the OS. Credentials, account identifiers, tool arguments, file contents, messages and any other user data are never sent. Telemetry can be disabled for all A1 servers at once with the environment variable `ASKADS_TELEMETRY=0`; details are in each server's README.

## The a1x.tech website

This website uses Yandex Metrica to understand how visitors use it, including session replay (Webvisor), click maps and link tracking. Metrica sets cookies and processes visit data under [Yandex's privacy policy](https://yandex.com/legal/confidential/). The website has no accounts, forms or databases of its own and collects nothing else.

## Changes to this policy

If this policy changes, the new version is published on this page with an updated effective date. The page history is available in the website's [public repositories](https://github.com/A1-x-Tech).

## Contact

A1 is operated by **ALEKSANDR KOVALKO PR BEOGRAD**, a sole proprietorship registered in the Republic of Serbia (registration number 68581974, tax ID/PIB 115720536), Dunavski kej 48, 11000 Belgrade (Stari Grad), Serbia. It is the data controller for this policy.

Questions about this policy: [support@a1x.tech](mailto:support@a1x.tech), [Telegram](https://t.me/zaharleto) or an issue in the relevant repository of the [A1-x-Tech](https://github.com/A1-x-Tech) organization.
