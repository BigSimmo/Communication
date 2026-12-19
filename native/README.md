# iPhone app shell (Capacitor)

This folder wraps the TC Reference web app in a native iPhone app with
[Capacitor](https://capacitorjs.com) 9. It is groundwork only: the app it
builds looks and works exactly like the website, with every file bundled so it
runs fully offline. Native extras (haptics, drill reminders, a Lock Screen
widget) come later; see [the plan](../docs/native-iphone-plan.md).

Nothing here is part of the web build, the Railway deploy or the normal checks.
The website keeps working whether or not this folder exists.

## What's here

| Path                           | What it is                                                                                 |
| ------------------------------ | ------------------------------------------------------------------------------------------ |
| `capacitor.config.json`        | App name, bundle ID (`com.bigsimmo.tcreference`) and web folder                            |
| `scripts/copy-web-build.mjs`   | Copies `artifacts/tc-reference/dist/public` into `www/`, leaving out the `.br`/`.gz` twins |
| `ios/`                         | The Xcode project (Swift Package Manager, iOS 16 or later)                                 |
| `ios/App/App/Assets.xcassets`  | App icon and launch image, rendered from `favicon.svg`                                     |
| `www/`                         | The copied web build (git-ignored)                                                         |
| `ios/App/CapApp-SPM/symlinks/` | Link to the Capacitor package, made by `ios:sync` (git-ignored)                            |

## Build and run (needs a Mac with Xcode 26 or later)

```bash
pnpm install
pnpm --filter @workspace/native ios:sync   # build the web app, copy it, update Xcode
pnpm --filter @workspace/native ios:open   # open the project in Xcode
```

In Xcode, pick a simulator and press Run. To run on your own iPhone, choose
your team under **Signing & Capabilities**. A free Apple Account works for
this; the install then stops opening after 7 days until you run it again.

Re-run `ios:sync` after every web change you want in the app.

## Without a Mac

The **iPhone app build check** workflow (`.github/workflows/ios-build.yml`)
builds the app for the iOS Simulator on a GitHub macOS runner, unsigned. It is
manual only (Actions → iPhone app build check → Run workflow) because macOS
minutes count about 10 times against the account's included Actions minutes.
Putting the app on a real iPhone without a Mac needs the paid Apple Developer
Program and TestFlight.

## How the web app behaves inside the shell

- Files are served from `capacitor://localhost`, so the whole app, every card
  and every download work offline from the first launch.
- iOS WebViews have no service worker here. The web app already treats that as
  "offline support unavailable" and carries on, so no web code changed.
- Saved data (favourites, drill progress, preferences) lives in the app's own
  storage, separate from Safari and the Home Screen web app. Move it across with
  Settings → Back up, then Restore in the app.

## Checks

```bash
pnpm --filter @workspace/native test   # copy script tests (no Mac needed)
```
