# Changelog

## 1.0.0
- First stable release, based on 0.1.32.
- Updated the release version and privacy documentation; no functional changes.

## 0.1.32
- Moved funding links into icon buttons in the settings header.
- Added the GitHub repository and maintainer email links at the bottom of settings, localized in all eight languages.
- Kept external navigation user-initiated and updated public contact documentation.

## 0.1.31
- Replaced extension and toolbar icons with the branded OMG / OpenMouseGestures artwork.
- Applied the same artwork to the settings header, favicon and README files.
- Added transparent padding to the 128 px store icon.

## 0.1.30
- Configured the maintainer-provided GitHub Sponsors and Buy Me a Coffee links.
- Kept GitHub Sponsors available as a link before approval; no polling or automatic requests.
- Updated funding documentation and regression tests.

## 0.1.29
- Added an optional, localized funding section at the bottom of settings.
- Funding links remain unavailable until the maintainer configures verified profile URLs.
- No additional permissions, embedded payment widgets, tracking, or automatic network requests.

## 0.1.28
- Renamed the extension to OMG - OpenMouseGestures (short name: OMG).
- Added extension and toolbar icons in 16, 32, 48 and 128 px sizes.
- Added native Chrome metadata localization and separated interface translations into `i18n.js`.
- Removed redundant explicit host permissions; content-script site access remains.
- Preserved the existing local settings schema and added compatibility for OpenMouse custom-gesture backups.
- Reorganized release documentation and packaging.

## 0.1.27
- Fixed untranslated usage tips; added custom-gesture JSON export and import with validation and replacement confirmation.

## 0.1.26
- Renamed PrivateMouse to OpenMouse; added eight interface languages and automatic/manual language selection.

## 0.1.25
- Unified direction-sequence and shape matching for registration and execution of custom gestures.

## 0.1.24
- Hardened gesture event handling, keyboard shortcut execution, settings synchronization, gesture conflicts and frame handling.

## 0.1.23
- Removed debugger permission and debugger-based keyboard dispatch.
