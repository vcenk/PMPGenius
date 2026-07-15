# Windows Development Setup

## Folder

```powershell
cd C:\Users\cenkk\Desktop\VibeCoding
mkdir PMPGenius
cd PMPGenius
```

Copy this package's contents directly into the folder.

## Install

Git for Windows, Node.js LTS, pnpm via Corepack, VS Code, official OpenAI Codex extension/CLI, Android Studio, Android SDK/platform tools/emulator, required JDK, Docker Desktop, Supabase CLI, Expo/EAS CLI, and GitHub.

## Verify

```powershell
git --version
node --version
corepack enable
pnpm --version
java --version
adb --version
docker --version
```

## Codex

Start from repository root so `AGENTS.md` loads:

```powershell
cd C:\Users\cenkk\Desktop\VibeCoding\PMPGenius
codex
```

Ask Codex to confirm loaded instructions before the first task.

## Android

Install the SDK recommended by current Expo docs, platform tools, and an emulator. Enable virtualization and verify with `adb devices`.

## iOS from Windows

Windows cannot run the native iOS simulator. Use a physical iPhone and EAS cloud development/production builds. EAS Submit can upload from Windows. An Apple Developer account is required for signed device/production builds and store submission.

## Accounts

Supabase, Expo, Apple Developer, Google Play Console, RevenueCat, OpenAI API project, PostHog, Sentry, Vercel, and GitHub.

## Git initialization

```powershell
git init
git branch -M main
git add .
git commit -m "docs: add project specification"
```

Push to a private GitHub repository. Never commit secrets.
