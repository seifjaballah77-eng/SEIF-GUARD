# SEIF PICTURE — Browser Extension

SEIF PICTURE adds a tiny launcher on the left side of YouTube pages. It detects the current video element, recognizes Shorts by the /shorts/ route, and opens the browser's native Picture-in-Picture window with one click.

## Install preview
1. Extract the Windows ZIP.
2. Open chrome://extensions or edge://extensions.
3. Enable Developer mode.
4. Select Load unpacked and choose this browser-extension folder.
5. Open a YouTube video or Short and press the tiny left-side SEIF button.

## Current prototype limits
- Uses the browser's native Picture-in-Picture window; it does not yet provide a custom native player.
- The original video remains in its original tab. Return to original tab focuses that same tab; it does not create a duplicate.
- Shorts next/previous controls and custom drag/resize/placement controls are planned for the next implementation stage.
- Windows-wide always-on-top helper is a placeholder and is not yet implemented. Do not treat this preview as the completed companion application.
- The browser may control the native PiP close button and its appearance.
