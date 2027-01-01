# Development

**English** · [עברית](DEVELOPMENT.he.md)

## Structure

| Path | Contents |
|---|---|
| `site/` | The app. Every package is built from it |
| `site/app.js` | Screens, logic and question rounds |
| `site/data.js`, `terms.js`, `ops.js`, `cli.js`, `kb.js`, `vulns.js`, `guides.js` | Content |
| `site/gen.js`, `play.js` | Generated questions and interactive exercises |
| `site/local.js`, `update.js`, `guard.js`, `account.js` | Encryption, updates, network limits, optional server |
| `site/en/` | English copy. Generated, do not edit |
| `bank/` | Question sources. `python3 build_bank.py` builds `site/bank.js` |
| `i18n/` | Translation: `en.json` maps Hebrew to English |
| `android/`, `desktop/` | Wrappers for Android and for Windows and Mac |
| `tests/` | Tests. Run them from the repository root |

## Common tasks

```bash
npm ci --prefix i18n
node i18n/list.js        # strings without a translation; must be empty
node i18n/build.js       # rebuild site/en after any change
python3 build_bank.py    # after a change in bank/
pip install playwright   # the tests use an installed Google Chrome
python3 tests/ci.py      # the same checks that run on GitHub
```

Add a question by adding a line to a file in `bank/`. If it checks the same point as an existing question, add its id to that group in `SAME` in `site/app.js`, so that both never appear in one round.

## Packages

`bash build_all.sh` builds every package. It needs Node, Python with Playwright, Chrome, Java, the Android build tools, `@electron/packager`, `@electron/fuses` and `rcodesign`. Some scripts use `/tmp` for intermediate files.

Two private keys are needed and are kept outside the repository: `keys/update_priv.pem` signs updates, and `android/key.jks` with `android/key.pass` signs the APK. A build with other keys works as a separate app, but installed copies will refuse its updates.
