# Security

**English** · [עברית](SECURITY.he.md)

## Reporting a problem

Please report a vulnerability privately: on GitHub, open the **Security** tab and choose **Report a vulnerability**. Do not open a public issue for it. Include the version, the steps and what you expected to happen.

Only the latest version receives fixes.

## How the app protects data

| Area | What it does |
|---|---|
| Local progress | AES-256-GCM, with a key derived from the password in 600,000 rounds. A changed file is refused |
| Updates | Signed with ECDSA P-256. The signature covers the version and the SHA-256 of every file |
| Network | `connect-src` allows only the app's own site and servers the user configured |
| Daily update check | Reads one small file with the version number and sends nothing. Can be turned off in the settings |
| Claude online mode | Off by default. Uses the user's own API key, and only after they turn it on |

## What is never in this repository

The update signing key and the Android signing key. Anyone who finds a private key here should report it as described above.
