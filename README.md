# MemePilot Mobile (PWA starter)

This phone-first version runs in Android Chrome and can be added to the home screen. It does not require Android Studio or a Windows computer.

## Features
- Add multiple videos using Android's file/gallery picker.
- Store selected video files locally in the browser using IndexedDB.
- Add and save captions.
- Choose from a few meme-caption formats.
- Share a selected video using Android's native share sheet. If TikTok appears as a target, select it and finish the post in TikTok.
- Five suggested daily slots: 08:00, 11:00, 14:00, 17:00 and 20:00.

## Important limitations
- This is a starter PWA, not an APK.
- It does not automatically publish to TikTok, scrape trends, or log in to TikTok.
- Native share handoff depends on Android, browser and installed apps.
- Browser notifications in this starter only fire while the app page is open. For reliable background reminders, use Android Clock/Calendar or add a hosted push-notification backend in a later version.
- Video files are stored on this browser/device. Clearing browser site data may delete them. Keep original copies in your phone gallery.
- Meme formats are prompts, not permission to reuse copyrighted videos, sounds or images.

## How to use on your Android phone
A PWA needs to be served over HTTPS (or localhost) to install and use its service worker.

1. Put these files in a GitHub repository using the GitHub mobile app or mobile website.
2. In the repository, open Settings → Pages.
3. Set deployment to deploy from the `main` branch and `/ (root)`, then save.
4. Wait for GitHub Pages to publish the site.
5. Open the published HTTPS address in Chrome on Android.
6. Use Chrome's menu → Add to Home screen (or Install app, if shown).
7. Open MemePilot from your home screen, tap Add videos from gallery, and select clips.

You can also host the files on another HTTPS static host. Do not upload private videos to a public repository; only the app source files belong there.
