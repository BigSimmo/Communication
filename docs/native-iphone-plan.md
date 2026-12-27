# Native iPhone app: plan

Status, checked 27 December 2026: phase 0 (the scaffold) was merged in pull
request #166 on 20 December 2026 (AWST). When the plan was written, nothing had
been bought, enrolled in or signed up for.

## Why a native shell

The web app already installs to the Home Screen and works offline. Three things
josh asked for are out of reach for a web app on iPhone:

- **Drill reminders** at a set time each day. Web push on iOS needs a server
  and a push service; local scheduled reminders need a native app.
- **Haptics.** Safari ignores the web vibration API.
- **A Lock Screen or Home Screen widget** (today's drill, streak). Widgets are
  native WidgetKit code; a web app can't provide one.

[Capacitor](https://capacitorjs.com) wraps the existing build in a native app,
so the 107 cards, search, drills and everything else are reused as they are.
The website, its deploy and its checks stay exactly as they are.

## Choices made

| Choice                                                    | Why                                                                                                                            |
| --------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Capacitor 9 (current release)                             | Reuses the React build unchanged; plugins exist for haptics and local reminders; widgets can be added as a normal Xcode target |
| Bundle the web files in the app (not load the live site)  | Works offline from first launch, matches App Store rules on "just a website" apps better, and app updates are deliberate       |
| Swift Package Manager, iOS 16 or later                    | Capacitor's current default; iOS 16 is the first version with Lock Screen widgets                                              |
| Separate `native/` workspace package                      | Keeps the web build, Railway deploy and normal CI untouched                                                                    |
| Bundle ID `com.bigsimmo.tcreference`, name "TC Reference" | Placeholder for josh to confirm. The bundle ID can't change once the app is on the App Store                                   |
| Manual-only macOS build check                             | Proves the Xcode project compiles without a Mac, without spending Actions minutes on every PR                                  |

## Phases

**Phase 0: scaffold (this PR).** Capacitor config, Xcode project, app icon and
launch image, copy script with tests, manual build check, docs. No web code
changed.

**Phase 1: make the web app native-aware.** Small web changes that only take
effect inside the app, each behind one `isNativeApp()` check:

- Settings: hide "Add to Home Screen" help and say the app is fully offline
  (today it would say "open once with a connection").
- Hide "Save all cards for offline" (everything is already bundled).
- Open external links in Safari rather than inside the app.
- Check safe areas, the status bar colour and the keyboard on a real iPhone
  (run [the iPhone test checklist](iphone-test-checklist.md) in the app).

**Phase 2: haptics and drill reminders.** `@capacitor/haptics` for a light tap
on drill answers, copy and favourite; `@capacitor/local-notifications` for an
optional daily drill reminder at a time the person picks in Settings. Both are
on-device only: no server, no push service, no paid Apple capability. The
reminder wording will be plain ("Today's drill is ready") with no clinical or
patient content.

**Phase 3: widget.** A WidgetKit extension (SwiftUI) showing today's drill card
and streak on the Lock Screen and Home Screen. The web app writes a small
summary to a shared App Group through a tiny local Capacitor plugin; the widget
reads it. App Groups work with a free Apple Account, so this can be tried on
josh's own phone before any spend.

**Phase 4: TestFlight and the App Store.** Needs the paid Apple Developer
Program. Then: App Store Connect record, privacy label ("Data Not Collected":
everything stays on the phone), a privacy policy page, screenshots, and review.
Any store description or disclaimer wording that touches clinical use needs
josh's sign-off.

## What needs money or an Apple account

| Step                                          | Free?                                                                                                              |
| --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| Phases 0 to 3 in the iOS Simulator            | Free, needs a Mac with Xcode 26 or later                                                                           |
| Phases 0 to 3 on josh's own iPhone            | Free Apple Account, needs a Mac; each install opens for 7 days, then re-run from Xcode                             |
| Manual macOS build check on GitHub            | Uses included Actions minutes (about 10x rate on macOS); no new spend                                              |
| TestFlight, App Store, installs without a Mac | Apple Developer Program, US$99 a year (shown in AUD at enrolment, about A$145 to A$149). **Needs josh's approval** |

## josh's actions

1. Say whether you have a Mac with Xcode you can use. With one, phases 1 to 3
   can be tried on your own iPhone for free. Without one, a real-device test
   needs the paid program (step 3).
2. Confirm the app name "TC Reference" and bundle ID
   `com.bigsimmo.tcreference`, or give the ones you want.
3. Later, only when you want TestFlight or the App Store: approve enrolling in
   the Apple Developer Program (individual, about A$149 a year). Nothing has
   been enrolled.

## Known limits

- The Xcode project was generated on Linux and has not been compiled yet. The
  manual build check, or opening it in Xcode, is the first proof.
- Data saved in Safari or the Home Screen web app does not appear in the native
  app automatically; back up and restore to move it.
- Apple can reject apps that are "just a website". Bundled offline content plus
  reminders, haptics and a widget is the case for approval; the risk remains
  until review.
