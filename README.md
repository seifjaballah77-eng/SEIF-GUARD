 # SEIF PICTURE

SEIF PICTURE is a YouTube-focused browser extension with a Windows companion. The extension adds a tiny launcher on the left side of YouTube pages and opens the current video in the browser's native Picture-in-Picture window. The companion attempts to keep that existing PiP window above other applications.

## Current preview
- YouTube video element detection.
- Basic Shorts recognition from the /shorts/ route.
- One-click launch into native browser PiP.
- Original-tab tracking and Return to original tab without creating another tab.
- Windows tray companion that watches for the browser PiP window and applies topmost behavior.
- GitHub Actions creates a downloadable Windows ZIP artifact.

## Planned next
- Shorts next/previous controls driven by the original YouTube tab.
- Drag from the whole player surface, custom resize and left/center/right placement.
- Better browser-specific PiP window discovery and companion integration.
- Explicit close-session handling and polished controls.

## Build and download
Open the repository Actions tab, run Build SEIF PICTURE Windows ZIP, and download the artifact named SEIF-PICTURE-Windows-ZIP after a successful run.

## Install
Extract the ZIP. Load the browser-extension folder through chrome://extensions or edge://extensions with Developer mode enabled. Then run windows-helper/SEIF-PICTURE-Companion.exe.

## Important limitations
The first preview uses the browser's native PiP window, so its close button and some sizing/position behavior remain controlled by the browser. The Windows companion only applies always-on-top to detected PiP windows; title detection can vary by browser build. The ZIP is a preview, not yet the full custom player experience. Windows 7 requires SP1 and .NET Framework 4.8; verify on the target computer.
