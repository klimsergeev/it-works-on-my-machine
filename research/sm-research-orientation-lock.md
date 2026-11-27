# orientation-lock-chrome-android

## What does the documentation of the Screen Orientation API consist of?

MDN overview page "Screen Orientation API":

- Intro — the API provides information about the screen orientation; the page carries a Baseline "Widely available" badge (since March 2023, with some parts having varying support).
- Interfaces — one interface, `ScreenOrientation`.
- Specifications — a link to the W3C Screen Orientation specification.
- Browser compatibility — a table (it did not come through in the fetched text).
- Guides — "Managing screen orientation".
- Related property — `Screen.orientation`.

The `ScreenOrientation` interface page lists: properties `type` and `angle`; methods `lock()` and `unlock()`; event `change`.

The W3C specification defines `lock()` and `unlock()` with their steps, a set of common safety checks, and a fullscreen section with pre-lock conditions.

## Does Chrome for Android support `screen.orientation.lock()`, and from which version?

Not established from the fetched text (see "Not established"). What the sources say without a Chrome version: MDN says orientation locking is typically enabled only on mobile devices and when the browser context is full screen. The MDN page for `lock()` is labeled "Limited availability" (not Baseline). The Chrome 147 DevTools post says device emulation now honors `screen.orientation.lock()` by rotating the emulated device to the locked orientation; this is a DevTools statement, not a release version of the API.

## Under which conditions does `screen.orientation.lock('landscape')` succeed in Chrome for Android: does it require fullscreen, user activation, or an installed web app, and which errors does it reject with otherwise?

No source I read states Chrome-for-Android-specific conditions. What the sources state in general (MDN and the W3C specification):

- Fullscreen: the specification says a user agent MUST restrict `lock()` to simple fullscreen documents as a pre-lock condition. It also says installed web apps SHOULD be presented in fullscreen display mode as a pre-lock condition. MDN says locking is typically enabled only on mobile devices and when the browser context is full screen; its example calls `requestFullscreen()` before `lock()`.
- User activation: neither the MDN `lock()` page nor the specification mentions user activation.
- Installed web app: the MDN `lock()` page does not mention installed web apps. The specification mentions them only in the fullscreen pre-lock sentence above. The deprecated `Screen.lockOrientation()` (MDN) works only for installed web apps or pages in fullscreen mode.
- The call returns a promise that resolves after the lock is applied (after the `change` event fires, per the specification).
- Rejections, per the specification:
  - `InvalidStateError` — the document is not fully active (in the specification: not a fully active descendant of a top-level traversable with user attention).
  - `SecurityError` — the document's visibility state is `hidden`, or the sandboxed orientation lock flag is set (for example an `iframe` `sandbox` without `allow-orientation-lock`).
  - `NotSupportedError` — the user agent does not support locking to that orientation (the specification adds: a user preference or platform limitation makes the attempt fail).
  - `NotAllowedError` — the specification says this is the rejection when the pre-lock conditions the user agent imposes are not met. MDN's exception table for `lock()` does not list `NotAllowedError`.
  - `AbortError` — another `lock()` is made while one is pending, or `unlock()` is called while a lock is pending.
- web.dev's mobile video article calls `screen.orientation.lock('landscape')` after requesting fullscreen on the video container and warns the fullscreen request may silently fail in browsers that do not allow requesting fullscreen from the orientation change event.

## What happens to an active orientation lock in Chrome for Android when the page leaves fullscreen or `screen.orientation.unlock()` is called?

No Chrome-for-Android-specific statement found. Per the W3C specification:

- Fullscreen exit: the document runs the "fully unlock the screen orientation" steps — any pending lock promise is rejected with `AbortError` and a `null` lock is applied to the top-level document. Unloading the active top-level document does the same.
- `unlock()`: runs the common safety checks (failures are thrown synchronously: `SecurityError` when hidden or sandboxed, `InvalidStateError` when not fully active); if there is no active lock it returns `undefined`; if a lock is pending that promise is rejected with `AbortError`; then a `null` lock is applied, which returns the screen to its default orientation behavior. It returns no promise. The default orientation may not be known to the user agent, so it cannot predict whether or how the orientation will change.
- Hidden document: the specification does not say an existing lock is removed when the document becomes hidden; it only says `lock()` throws `SecurityError` while hidden.
- Manifest default: the web app manifest specification says the user agent MUST return the orientation to the default screen orientation any time the orientation is unlocked or the top-level traversable is navigated.

## Does Chrome for Android apply the web app manifest `orientation` member when an installed web app is launched, and in which display modes?

Not established for Chrome for Android (see "Not established"). What the sources state generally: the manifest `orientation` member sets the default orientation of the app on launch and during use; the browser or OS tries to honor it "when possible". The specification says that if the user agent supports the value, it becomes the default for the app's lifetime unless overridden at runtime, and that supporting the Screen Orientation API is optional for user agents. On display modes, MDN and the specification only say that implementers decide which orientation and display mode combinations are compatible, and that some browsers might not allow changing the default orientation in some display modes, for example `"display": "browser"`. MDN's manifest `orientation` page is labeled "Limited availability".

## Not established

- The first Chrome for Android version supporting `screen.orientation.lock()` — tried: MDN pages for `ScreenOrientation.lock()`, `ScreenOrientation`, and the Screen Orientation API overview (the compatibility table does not appear in the fetched text); searches limited to developer.chrome.com, web.dev and chromestatus.com for a release note or status entry (no entry found).
- Whether Chrome for Android itself requires fullscreen, user activation, or an installed web app for `lock()`, and which errors it actually rejects with — tried: same pages, the W3C specification, the web.dev mobile video article; they state only the general specification rules above.
- What Chrome for Android does with an active lock on fullscreen exit — tried: same sources; only the specification's behavior is stated.
- Whether Chrome for Android applies the manifest `orientation` member at launch, and in which display modes — tried: MDN manifest `orientation` pages (two URLs; the compatibility table did not appear in the fetched text), W3C Web Application Manifest specification (first 100000 of ~258000 characters read, the `orientation` section among them), searches on developer.chrome.com, web.dev and chromestatus.com.

## Outside the assignment

- The deprecated `Screen.lockOrientation()` and `Screen.unlockOrientation()`.
- Chrome 61 automatic video fullscreen on device rotation (applies when the screen is not locked through the Screen Orientation API).
