# Release checklist

## Packages

The source archive contains the complete project and tests. The store archive contains runtime files only, with `manifest.json` at the ZIP root. Do not upload the source archive to the Chrome Web Store.

## Before publication

- Choose a license and verify ownership of any third-party material. No license has been granted in this package.
- Public maintainer contact is included in PRIVACY.md and PRIVACY.ko.md. Publish the policy at an accessible URL and use it in the developer dashboard.
- Load the unpacked runtime folder in Chrome, exercise all actions, both circles, custom gestures, keyboard shortcuts, backup/restore (including an older OpenMouse backup), language switching and iframe behavior.
- Verify site access with the reduced manifest permissions, including actual installed-extension behavior.
- Capture screenshots of the verified extension and prepare a localized store listing. A 128 px icon with transparent padding is included in icons/icon128.png. The high-resolution logo is in icons/logo.png (source archive only).
- Confirm name and trademark availability; the chosen name is not a guarantee of availability.
- Review the developer dashboard privacy disclosures accurately; distinguish local processing from any transmission.

Official references:
- https://developer.chrome.com/docs/webstore/prepare
- https://developer.chrome.com/docs/webstore/cws-dashboard-listing
- https://developer.chrome.com/docs/webstore/program-policies/

## Suggested listing (English)

**Name:** OMG - OpenMouseGestures

**Summary:** Local-only mouse gestures with customizable actions and keyboard shortcuts.

**Description:** Hold the right mouse button, draw a gesture, and release to run an action. Customize 16 built-in gestures and add up to 16 custom gestures. Adjust recognition distance, show the mouse trail, preview actions, and export or import your custom gestures as JSON. Eight interface languages are supported, with automatic Chrome language selection and a manual override. Settings remain local; no debugger permission or external server transmission is used. Some reserved shortcuts, protected pages and sites requiring trusted keyboard input are not supported.

## Suggested listing (한국어)

**이름:** OMG - OpenMouseGestures

**소개:** 로컬 저장 방식의 마우스 제스처. 실행 동작과 키보드 단축키를 설정할 수 있습니다.

**상세:** 우클릭을 누른 채 제스처를 그리고 놓으면 설정한 동작이 실행됩니다. 기본 제스처 16개와 사용자 제스처 최대 16개, 인식 거리 조절, 궤적 표시, 실행 동작 미리 보기, JSON 백업·복원을 지원합니다. 8개 언어를 Chrome 언어에 맞게 자동으로 적용하거나 직접 선택할 수 있습니다. 설정은 로컬에 저장되며 디버거 권한이나 외부 서버 전송을 사용하지 않습니다. 일부 예약 단축키 및 보호된 페이지 등에서는 사용이 제한됩니다.

## Optional funding setup / 후원 설정

Configured public profiles:
- https://github.com/sponsors/roxnook233/ (may redirect until GitHub approval)
- https://buymeacoffee.com/roxnook

The URLs are stored in `support.js`. Ko-fi remains unconfigured. Verify the public recipient and actual payment and payout onboarding before accepting contributions. No payment credentials or private account details belong in the source. Links only open on user request; there is no status polling. Rebuild both archives if URLs change.

GitHub Sponsors 승인 전에는 일반 프로필로 연결될 수 있습니다. 실제 결제 및 정산 가능 여부는 개발자가 확인해야 합니다. GitHub 저장소에도 후원 버튼을 추가하려면 `.github/FUNDING.yml`을 별도로 설정할 수 있습니다.
