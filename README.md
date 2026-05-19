<div align="center">

# Pacer: Hourly Step Tracker

> **Most step counters tell you you're behind at 10pm. Pacer tells you at 10am.**

<a href="https://apps.apple.com/us/app/pacer-hourly-step-tracker/id6763723953">
  <img src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg" alt="Download on the App Store" height="56">
</a>

[**pacer-hourly-tracker-app.vercel.app**](https://pacer-hourly-tracker-app.vercel.app) · [App Store](https://apps.apple.com/us/app/pacer-hourly-step-tracker/id6763723953) · $3.99 once · 2.4 MB · Apple Watch

<br>

<img src="assets/screenshots/01-dashboard.png" alt="Pacer dashboard on Apple Watch" width="280">

</div>

<br>

Pacer spreads your daily step goal across your active hours and shows whether you're ahead or behind pace right now, on every glance. A 10,000-step goal isn't a midnight cliff. By 3pm you can know if you're on track.

## What you get

- A live ahead/behind number on your wrist — *"+420"* or *"−180"*, not a percentage.
- Three watch-face complications: *rectangular* (steps + delta + pace bar), *Pacer Steps* (circular), and *Pacer Delta* (circular).
- Custom active hours. Active from 10am? Winding down by 6pm? Set it once.
- Gentle behind-pace nudges if you slip off pace.

## How it works

Set a daily goal and an active window (default 9am–8pm). Every minute Pacer computes your on-pace target — a moving line from 0 at your start time to your goal at your end time. The delta between your actual steps and that target is your dashboard, your complication, your nudge.

## What makes Pacer different

Apple's Activity Rings show your step total at end of day. Pacer shows whether you are ahead or behind your goal *right now*, mid-day, on a watch-face complication — so you can correct course while there is still time.

## Screenshots

| | | |
|:-:|:-:|:-:|
| ![Dashboard](assets/screenshots/01-dashboard.png) | ![Stats](assets/screenshots/02-stats.png) | ![Goal picker](assets/screenshots/03-goal-picker.png) |
| **Dashboard** · Live pace | **Stats** · Steps + delta | **Goal picker** · Wheel UI |
| ![Active hours](assets/screenshots/04-active-hours.png) | ![Notification](assets/screenshots/05-notification.png) | ![Complication](assets/screenshots/06-complication.png) |
| **Active hours** · Your schedule | **Nudge** · Behind-pace alert | **Complication** · Watch face |

## Privacy

Pacer collects nothing. HealthKit step counts stay on your watch — no servers, no accounts, no analytics, no third-party SDKs.

## Perfect for

- Walkers who want nudges, not alarms
- Shift workers with non-standard hours
- Anyone trying to get their steps in for the day, every day

## Built with

SwiftUI and Swift 6 for smooth, battery-friendly performance. watchOS 26.2+.

## Links

- App Store · [Download Pacer ($3.99)](https://apps.apple.com/us/app/pacer-hourly-step-tracker/id6763723953)
- Website · [pacer-hourly-tracker-app.vercel.app](https://pacer-hourly-tracker-app.vercel.app)
- Support & feedback · [Submit via form](https://docs.google.com/forms/d/e/1FAIpQLSdJWot12HMkp8ph5c-OiZB_UNNETmSg9cYUBSHUJBLnSMhUaQ/viewform?usp=sharing&ouid=115099249155637653195)

---

This repository is the source for [pacer-hourly-tracker-app.vercel.app](https://pacer-hourly-tracker-app.vercel.app). The app's source code is closed source.

© 2026 Aditya Gupta. Content licensed under [MIT](LICENSE).
