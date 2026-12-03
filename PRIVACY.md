# Privacy Policy — OMG - OpenMouseGestures

**Applies to version 1.0.0.**

OMG - OpenMouseGestures is a mouse-gesture extension for Chrome. It requires no account and does not transmit user data to the developer or an external server.

## Data processed

- Mouse movement coordinates and mouse button events are processed in memory to recognize gestures. The extension does not log general mouse activity or browsing history.
- Settings, gesture names, normalized custom gesture coordinates, and assigned actions and shortcuts are saved in `chrome.storage.local`. Temporary browser-window fullscreen restoration state may be stored in `chrome.storage.session`.
- When requested by a configured gesture, the extension uses Chrome's sessions API to identify and restore a recently closed tab or window. It does not maintain a separate history database.
- Keyboard shortcut recording is limited to the settings interface. In web pages, the extension listens for Escape during gestures and may dispatch a user-configured shortcut to the current page. It does not collect typed text or passwords.
- Custom gesture backups are JSON files exported or imported by the user. The extension does not upload them.

## Permissions

`storage` supports local preferences and temporary window state. `sessions` supports restoration of closed tabs or windows. Content scripts run on permitted sites and frames to detect gestures and execute page-level actions. Chrome may restrict access to certain pages. The extension does not request the debugger permission or use remote code, analytics, advertising, or tracking services.

## Data sharing and retention

The extension does not sell, transfer, or share user data with its developer or third parties. A configured browser action or keyboard shortcut can cause the browser or website to respond normally, including navigation or network activity initiated by that website. This policy describes the extension, not third-party sites or Chrome itself.

Local settings remain until changed or removed. Delete custom gestures individually, replace them via backup import, or uninstall the extension to remove its stored data from that installation. Restoring basic defaults preserves custom gestures and the selected language. Exported files remain under your control and must be deleted separately.

Optional funding links on the settings page open an external provider only when clicked. OMG does not send gesture settings or payment information to the provider, embed payment forms, or load funding widgets. The provider handles payments under its own terms and privacy policy.

## Changes and contact

Policy updates will be published with the project. Contact: [roxnook233@gmail.com](mailto:roxnook233@gmail.com) · [GitHub](https://github.com/roxnook233/OMG---OpenMouseGestures).
Repository and email links open only on user request. Email is composed in the configured mail handler; OMG does not send it automatically.
