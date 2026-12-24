# Building Windows Installer (`Telegram-Account-Manager-Setup.exe`)

## Recommended Method: GitHub Actions (Windows x64)
1. Push this repository to GitHub (branch `main`).
2. Ensure `package-lock.json` is committed in the repository root.
   - If not yet generated locally, run `npm install --package-lock-only` and commit the resulting `package-lock.json`.
3. Open the **Actions** tab in your GitHub repository.
4. Select **Build Windows Installer** (`.github/workflows/build-windows.yml`).
5. Trigger it automatically by pushing to `main`, or click **Run workflow** manually.
6. The pinned `windows-2022` runner executes:
   - `npm ci` (pinned Node.js `22.14.0`)
   - `npm run rebuild:native` (rebuilds `better-sqlite3` for Electron's ABI)
   - `npm run proof:tdlib` (verifies `tdjson.dll` resolves and reaches `authorizationStateWaitTdlibParameters`)
   - `npm run lint`
   - `npm run typecheck`
   - `npm run test`
   - `npm run build:all`
   - `npx electron-builder --win nsis --x64 --publish never`
   - Packaged smoke test: `release\win-unpacked\Telegram Account Manager.exe --smoke-test`
   - Uploads `release/Telegram-Account-Manager-Setup.exe` as artifact `Telegram-Account-Manager-Setup-win-x64`
7. Open the completed green workflow run, scroll to **Artifacts**, and download `Telegram-Account-Manager-Setup-win-x64`. Unzip it to extract `Telegram-Account-Manager-Setup.exe`.

## Building Locally on Windows x64
```powershell
npm ci
npm run rebuild:native
npm run proof:tdlib
npm run lint
npm run typecheck
npm run test
npm run dist:win
```
The installer is written to `release\Telegram-Account-Manager-Setup.exe`.

## Unsigned Installer Notice
`signAndEditExecutable: false` is configured in `electron-builder.yml` because no code-signing certificate is bundled. Windows SmartScreen will show an unknown-publisher warning on first launch until you sign the executable with your own certificate.
