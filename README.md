# OMG - OpenMouseGestures

<img src="icons/logo.png" alt="OMG - OpenMouseGestures" width="160">

[한국어](README.ko.md)

Privacy-first mouse gestures for Chrome. Hold the right mouse button, draw a gesture, and release to perform an action. Gesture settings stay on your device; OMG - OpenMouseGestures does not send them to external servers.

## Features

- 16 built-in gestures with a shared set of 16 configurable actions.
- Up to 16 custom mouse gestures with configurable actions or keyboard shortcuts.
- Independent clockwise and counterclockwise circle gestures.
- Adjustable recognition distance, optional gesture trails and action previews.
- JSON export and import of custom gestures.
- Eight interface languages: English, Korean, Hindi, Spanish, Arabic, French, Japanese and Simplified Chinese. Follow Chrome's interface language or select one manually. Unsupported browser languages fall back to English.
- Local settings, automatic saving and no debugger permission.

## Support development

Optional contributions do not unlock or restrict any feature. You can support development using [Buy Me a Coffee](https://buymeacoffee.com/roxnook) or [GitHub Sponsors](https://github.com/sponsors/roxnook233/). The GitHub Sponsors link may redirect to the maintainer's profile until approval is complete. Payments take place on the external provider website; OMG does not send gesture data or payment details.

## Project and contact

[GitHub](https://github.com/roxnook233/OMG---OpenMouseGestures) · [roxnook233@gmail.com](mailto:roxnook233@gmail.com)

## Installation (developer mode)

Requires Chrome 109 or later. No build step or runtime packages are required.

1. Download and extract the extension source or release archive.
2. Open `chrome://extensions` and enable Developer mode.
3. Select **Load unpacked** and choose the directory containing `manifest.json`.
4. Refresh any already-open web pages. Click the OMG - OpenMouseGestures toolbar icon to open settings.

For an unpacked update, replace files in the existing extension directory and click **Reload** on its extension card. Refresh open web pages afterward. Back up custom gestures before moving to a different extension installation.

## Usage

Hold the right mouse button, draw a gesture and release. Press Esc to cancel, or hold Shift while right-clicking to open the normal context menu. Gestures do not start in editable input fields. Enable or disable gestures, change recognition distance and select actions in the settings page.

### Default gestures

| Gesture | Action |
| --- | --- |
| Left | Back |
| Right | Forward |
| Up | Scroll up |
| Down | Scroll down |
| Up → diagonal down → up | Top of page |
| Down → diagonal up → down | Bottom of page |
| Down → right | Close current tab |
| Left → up | Restore closed tab |
| Up → right | Next tab |
| Up → left | Previous tab |
| Left → down | Duplicate tab |
| Down → left | Disabled |
| Right → up | Disabled |
| Right → down | Disabled |
| Clockwise circle | Reload |
| Counterclockwise circle | Reload |

All default gestures can be reassigned, including the two circle gestures.

### Custom gestures and backup

In **Custom gestures**, add a mouse gesture by drawing with the right mouse button. Enter a name and select an action. To send a keyboard shortcut, choose the keyboard shortcut action and record the key combination. A sufficiently similar shape or matching direction sequence can match an existing gesture. Ambiguous matches are not executed.

Use **Export backup** to save custom gestures to a local JSON file. Use **Import backup** to restore them. Confirming import replaces your custom gesture list; built-in gesture assignments and other settings are not included. Export your existing list first if you want to keep it.

## Privacy and permissions

- `storage`: saves configuration locally and keeps temporary fullscreen restoration state.
- `sessions`: restores recently closed tabs or windows through Chrome's API.
- Site access: content scripts recognize mouse gestures and perform page-level actions on permitted websites, including permitted embedded frames.

The extension processes gesture coordinates and shortcut settings locally. It does not include analytics, advertising, a user account or external data uploads. Custom gesture backups are files selected and managed by the user.

## Known limitations

- Chrome internal pages, the Chrome Web Store and some protected pages do not allow content scripts.
- A gesture crossing an iframe boundary is canceled.
- Keyboard shortcuts sent as synthetic DOM events may not be accepted by websites. Browser-reserved shortcuts without a supported API cannot be reliably executed. YouTube's F shortcut uses the player fullscreen control or Fullscreen API and depends on page permissions and user activation.
- Opening a new installation with a different extension ID may not carry over local settings automatically.

## Development and testing

Runtime code is plain JavaScript, HTML and CSS. Run the unit tests using Node.js 18 or later:

```sh
node --test tests/extension.test.cjs
```

Optional browser tests require Playwright and Chrome:

```sh
node tests/browser-smoke.cjs
node tests/live-extension.cjs
```

The unit tests use mocked browser APIs; they do not substitute for testing an installed extension. Before publishing, verify actual browser behavior, including all supported languages and backup/restore.

See the [privacy policy](PRIVACY.md), [changelog](CHANGELOG.md), and [release checklist](RELEASE.md). Backups exported by OpenMouse 0.1.27 can also be imported.

## License

No license has been selected for this draft. The project owner should choose and add a LICENSE file before describing the project as open source.
