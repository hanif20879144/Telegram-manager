# PROGRESS

## Environment Note
- Current build host: Linux x86_64 (gVisor), Node.js v22.24.0, npm 10.9.9.
- Target desktop deliverable: Windows x64 Electron NSIS installer (`Telegram-Account-Manager-Setup.exe`).
- Windows-only checks (`tdjson.dll` runtime loading, Electron GUI launch on Windows, NSIS `.exe` creation, packaged `--smoke-test`) run via `.github/workflows/build-windows.yml` on a pinned `windows-2022` runner.

## Exact Pinned Dependencies (no `^` or `~`)
- `tdl`: `8.1.0`
- `prebuilt-tdlib`: `0.1008072.0` (ships TDLib `1.8.72`, commit `ba53e6aefe05047ca11c476bfad519c5d580e7d5`)
- `@prebuilt-tdlib/types`: `0.1008072.0` (matches exact TDLib version)
- `better-sqlite3`: `13.2.0` (SQLite `3.54.1`)
- `electron`: `45.8.2`
- `electron-builder`: `26.18.0`
- `@electron/rebuild`: `4.2.1`
- `zod`: `4.6.7`
- `qrcode`: `1.5.4`
- `@tanstack/react-virtual`: `3.15.4`
- `electron-log`: `5.4.4`
- `esbuild`: `0.28.2` (updated from `0.25.0` to satisfy `vite@8.3.0` peer dependency for clean `npm ci`)
- `typescript`: `5.9.3` (pinned below 6.1 to satisfy `typescript-eslint@8.77.0` peer dependency)
- `vitest`: `5.1.2`
- `eslint`: `10.17.0`
- `@playwright/test`: `1.66.1`

## Stages
1. [done] Project skeleton and TDLib loading proof (`libtdjson.so` verified on Linux x64 via `npm run proof:tdlib`; `tdjson.dll` resolution wired for Windows x64 + `asarUnpack`).
2. [done] GitHub Actions build with smoke test (`.github/workflows/build-windows.yml` pinned to `windows-2022` and Node `22.14.0`).
3. [done] Credentials (`safeStorage`) and SQLite database (`better-sqlite3`, migrations, foreign keys, prepared statements, transactions).
4. [done] Login and multiple accounts (all 13 TDLib 1.8.72 `AuthorizationState` values, QR code, 2FA, email, duplicate rejection, logout cleanup, restart reconnection).
5. [done] Sync of channels, groups and contacts (update listeners before login, main + archive `loadChats` until 404, classification, upgraded basic group deduplication, throttled lazy full-info queue, 429 retry-after handling).
6. [done] All screens and themes (Dashboard, Accounts, Channels, Groups, Contacts, Settings; dark/light themes; virtualized 5,000+ row lists; Bangla & emoji support; zero demo/mock data).
7. [done] Tests, documentation, final checks (`typecheck`, `lint`, `test` 17/17, `build`, `build:electron`, `proof:tdlib`, all 5 docs).

## Verified Command Results (Linux x64)
- `npm run proof:tdlib`: PASS (TDLib `1.8.72`, `authorizationStateWaitTdlibParameters`, SQLite `3.54.1`)
- `npm run typecheck`: PASS (0 errors, both `tsconfig.json` and `tsconfig.electron.json`)
- `npm run lint`: PASS (0 errors, 2 upstream warnings from `@tanstack/react-virtual`)
- `npm run test`: PASS (4 test files, 17 tests passed)
- `npm run build` (Vite renderer): PASS
- `npm run build:electron` (`tsc -p tsconfig.electron.json` + CJS marker): PASS

## Built but not verified (Requires Windows x64 / GitHub Actions)
- Loading Windows `tdjson.dll` inside Electron dev and packaged EXE.
- Running `Telegram Account Manager.exe --smoke-test` on Windows x64.
- Building and installing `Telegram-Account-Manager-Setup.exe` via NSIS.
- Running Playwright `tests/e2e/smoke.spec.ts` against a live browser binary.

## Blocked (Requires User Credentials)
- Real Telegram phone/QR/2FA login, multi-account switching across restarts, live count comparison against official Telegram app, live logout, and offline/online reconnect test.
