# mobile-fullscreen

## What does the documentation of the Fullscreen API consist of?

The MDN page "Fullscreen API" has these sections:

- Limited availability notice — says the API is not Baseline because some major browsers lack it.
- Introduction — shows an element and its descendants fullscreen.
- Interfaces — the API has none of its own; it extends existing ones.
- Instance methods — `Document.exitFullscreen()` and `Element.requestFullscreen()`.
- Instance properties — `Document.fullscreenElement`, `Document.fullscreenEnabled`, and the obsolete `Document.fullscreen`.
- Events — `fullscreenchange` and `fullscreenerror`.
- Security considerations — user activation, the `fullscreen` Permissions-Policy directive, the Permissions API.
- Examples — a video toggled fullscreen with the Enter key.
- Specifications — link to the WHATWG Fullscreen standard.
- Browser compatibility — the support table.
- See also — related methods, properties, CSS selectors, the `allowfullscreen` attribute.

The WHATWG Fullscreen standard (fullscreen.spec.whatwg.org) additionally defines the `requestFullscreen()` conditions, user-agent exit behavior, and UI notification requirements.

## Does `Element.requestFullscreen()` work in Safari on iPhone, and if so, from which iOS version and on which elements?

The sources read state that it does not work on arbitrary elements on iPhone. Details from what was read:

- WebKit's Safari 16.4 post says that version supports the updated, unprefixed Fullscreen API on macOS and iPadOS. It does not mention iPhone.
- WebKit bug 206854 (still open, last changed 2026-10-30): the reporter says element fullscreen was removed from iOS while iPadOS kept prefixed support; commenters say element fullscreen works on iPad but not on iPhone, and on iPhone only `<video>` elements get fullscreen. A comment from June 2026 says the Safari 27 beta notes still mention nothing about element fullscreen on iPhone.
- Apple Developer Forums thread 133248 (a user-written thread, with two Apple staff posts): a prefixed `webkitEnterFullScreen` worked only on `<video>` on iPhone; Apple staff said in October 2023 that support was in the Safari 17.2 beta on iPhone; users reported it only appeared behind a feature flag (Settings > Safari > Advanced > Feature Flags > Fullscreen API) and not on divs and iframes in the 17.2 release. The thread quotes the Safari 17.4 beta release notes: "Fixed multiple issues by disabling support for the Fullscreen API on iOS."
- web.dev "Making fullscreen experiences" says iOS Safari has no fullscreen API (the article is old; no date or iOS version is given on the page text read).
- On iPad (not asked about here beyond contrast): the Apple forum thread reports an input gaining focus knocks the page out of fullscreen.

## Does `Element.requestFullscreen()` work in Chrome for Android, and which conditions must be met for the request to succeed?

web.dev "Making fullscreen experiences" states that Chrome on Android supports the fullscreen API. The MDN and WHATWG pages state the conditions:

- Transient user activation is required (a click or key press); the request must be made from an event handler. The WHATWG standard also allows the request from a user-generated orientation change.
- The document must be fully active, the element must be connected to a document, and the element and its document must not be the same node.
- The element cannot be in a hidden popover state or an already-shown popover.
- The document must be allowed to use the `fullscreen` Permissions-Policy feature; the default allowlist is `self`, so a third-party iframe needs the header and an `allow="fullscreen"` (or `allowfullscreen`) attribute on the iframe.
- The element cannot be an `svg`, `math`, or `dialog` element, per the WHATWG standard. Windowed plug-in content cannot go fullscreen.
- Fullscreen must be supported: no user preference, security risk, or platform limitation may block it.
- On failure, `fullscreenerror` fires and the returned promise rejects with `TypeError`.
- Options: `navigationUI` (`auto`, `show`, `hide`) and `keyboardLock` (`none`, `browser`); the standard says the user agent may override both.
- web.dev: on WebKit/Blink, fullscreening `document.body` shrinks its width; use `document.documentElement` instead.

The Chrome-for-Android version in which this began was not obtained (MDN compatibility tables did not come through).

## Which browser or system UI stays visible in fullscreen mode in Safari on iPhone and in Chrome for Android, and which user actions or events end fullscreen mode?

Safari on iPhone: not established for the element Fullscreen API, since the sources read say it is not available there (see the iPhone answer above). The Apple forum thread mentions, for the 17.4 beta, a large close button and a persistent "X" overlay in the top-left corner, reported by users.

Chrome for Android, what stays visible:

- web.dev says fullscreen removes the browser's navigation controls (Back, Forward, Refresh), so the page needs its own navigation.
- MDN says fullscreen removes all browser UI and other applications from the screen until fullscreen ends, and that a notification explains how to exit.

What ends fullscreen (general, from MDN and WHATWG):

- `document.exitFullscreen()`; the user's browser exit key (Esc on desktop, long-press of Esc with keyboard lock).
- The user agent may end fullscreen at any time for any reason, such as navigating to another page, changing tabs, or switching applications.
- web.dev: changing the URL with `window.location`, clicking an external link, or changing the URL with `pushState` breaks out of fullscreen.
- Removing the fullscreen element (or an ancestor) from the DOM; unloading the document.

## Which values does the web app manifest `display` member take, and which of them open the page without the browser address bar?

Values (MDN, web.dev):

- `fullscreen` — all browser UI hidden, whole display area used. Opens without the address bar.
- `standalone` — native-app-like window; excludes UI such as the URL bar but may keep other elements such as the status bar. Opens without the address bar.
- `minimal-ui` — standalone-like with a minimal set of navigation UI (typically back, forward, reload, and a way to view the URL). MDN does not state whether the address bar is absent; web.dev says it keeps minimal navigation controls such as back and reload.
- `browser` — a conventional browser tab or window; the default.

Fallback when a mode is unsupported: `fullscreen` → `standalone` → `minimal-ui` → `browser`. The `display_override` member lists preferred modes in order, then the browser falls back to `display`. The browser may override the requested mode; the `display-mode` media feature shows the mode actually in use.

## How does Safari on iOS open a page added to the home screen: which manifest `display` values and which Apple-specific meta tags does it apply, and from which iOS version?

- WebKit (Web Push for Web Apps post, iOS/iPadOS 16.4 article): a site whose manifest `display` is `standalone` or `fullscreen` becomes a Home Screen web app that opens like any other app rather than in a browser; the post says nothing about `minimal-ui` or `browser`. It does not name the version where this started. If the site has neither such a manifest nor the web-app-capable meta tag, it is saved as a bookmark; from iOS/iPadOS 16.4 those bookmarks open in the user's default browser.
- WebKit "Features in Safari 26.0" (iOS 26 and iPadOS 26): by default every website added to the Home Screen opens as a web app; a manifest is no longer required, but if present its settings apply and its icons are used. The user can turn off "Open as Web App" when adding the site to get a bookmark instead. Before this, the meta tag or a manifest `display` value was required.
- Apple's "Configuring Web Applications" (archive) lists the Apple-specific tags and links:
  - `<meta name="apple-mobile-web-app-capable" content="yes">` — runs without Safari's URL field and bottom button bar; only the status bar remains. Any other value or absence: displayed in Safari. `window.navigator.standalone` is true in this mode.
  - `<meta name="apple-mobile-web-app-status-bar-style" content="...">` — has no effect unless standalone mode is on. Values (Apple's Safari HTML reference): `default` (default; content below the status bar), `black` (black bar; content below), `black-translucent` (content on the entire screen, partly under the status bar).
  - `<meta name="apple-mobile-web-app-title" content="...">` — label under the icon; defaults to `<title>`.
  - `<link rel="apple-touch-icon" href="...">` (optionally with `sizes`) — Home Screen icon; `<link rel="apple-touch-startup-image" href="...">` — launch image.
- web.dev "Making fullscreen experiences" says iOS users can add the app to the Home Screen and launch it full-screen using `apple-mobile-web-app-capable`.

## What does Chrome for Android require for a page added to the home screen to open with `display` set to `fullscreen` or `standalone`?

- web.dev "What does it take to be installable?" lists the criteria for Chrome: not already installed; HTTPS; user engagement (clicked or tapped the page at least once, and viewed it at least 30 seconds); a manifest with `short_name` or `name`, `icons` including 192px and 512px, `start_url`, `display` set to `fullscreen`, `standalone`, `minimal-ui`, or `window-controls-overlay`, and `prefer_related_applications` absent or `false`. The manifest must be linked from the page with `<link rel="manifest">` (web.dev "Add a web app manifest"). The web.dev page states the engagement rule as a condition for install prompting; it also says users can install an app even if it does not meet these criteria.
- MDN "Making PWAs installable": Chrome for Android lets users install any website as an app, with or without a manifest and regardless of the criteria. Chrome installs as a WebAPK only on devices with Google Mobile Services; on devices without them it adds a browser-badged home-screen shortcut that opens the site in the browser.
- web.dev "WebAPKs": Chrome generates and installs a WebAPK from the manifest when the user adds the app to the home screen; launched from the launcher with `"display": "standalone"` it opens without browser chrome.
- Not established: what a page added without meeting the criteria (on a GMS device) opens as with `display` set.

## Can the web app manifest fix the screen orientation to landscape, and do Safari on iOS and Chrome for Android apply it?

The manifest `orientation` member takes `any`, `natural`, `portrait`, `portrait-primary`, `portrait-secondary`, `landscape`, `landscape-primary`, `landscape-secondary` (MDN). `landscape` or `landscape-primary` sets landscape. It sets the default orientation at launch of the installed app, for all its top-level browsing contexts; the browser reverts to it on navigation unless changed at runtime. Some browsers do not allow changing the default orientation in certain display modes such as `browser`; vendors and devices decide which orientations are compatible. web.dev notes games typically pair `"display": "fullscreen"` with an orientation, applied when the app launches from the home screen.

Whether Safari on iOS and Chrome for Android apply it: the MDN compatibility table was not returned by the fetch tool; no allowed source read states support per browser. See "Not established".

## Is `screen.orientation.lock()` supported in Safari on iOS and in Chrome for Android, and what preconditions does it have?

Preconditions (W3C Screen Orientation spec, MDN): the user agent must restrict `lock()` to simple fullscreen documents, otherwise the promise rejects with `NotAllowedError` (the spec text); MDN says it is typically only enabled on mobile and typically requires fullscreen. The document must be fully active (`InvalidStateError`), visible, and not sandboxed without `allow-orientation-lock` (`SecurityError`); an unsupported orientation gives `NotSupportedError`. The spec says user agents should require installed web apps to use the fullscreen display mode. The spec text read does not state a user activation requirement.

Safari on iOS: WebKit's Safari 16.4 post says `lock()` and `unlock()` remain experimental, enabled in Settings > Safari > Advanced > Experimental Features. WebKit bug 257695 (resolved WORKSFORME): with the flag on iPad it failed with a multitasking `NotSupportedError`; in fullscreen testing the error was "SecurityError: Locking the screen orientation is only allowed when in fullscreen"; a commenter said iPhone lacked HTML fullscreen so lock could not work there; another said it may work for a Home Screen web app but the fullscreen requirement could still block it.

Chrome for Android: no allowed source read states support explicitly. Not established.

## Do current versions of Safari on iOS and Chrome for Android hide the address bar when the page is scrolled, and can a page cause this itself?

Chrome for Android: Chrome's "URL bar resizing" post implies the bar hides and shows with scrolling and says it does not show on scroll in fullscreen; it describes no page-initiated way. Chrome's "Prepare for viewport resize behavior changes" post does not mention the URL bar.

Safari on iOS: not established.

Page-triggered: web.dev "Making fullscreen experiences" describes `window.scrollTo(0, 1)` on page load as a non-standard, poorly supported hack and advises against it.

## Not established

- Per-version support of `Element.requestFullscreen()` in Chrome for Android and Safari on iOS (MDN compatibility tables) — tried: MDN Fullscreen API, `requestFullscreen`, `display`, `orientation`, `lock` pages via WebFetch (tables not included in returned text); WebKit and Apple pages.
- What Safari on iPhone keeps visible in fullscreen, since the element API is not available there — tried: Apple forum thread, WebKit bug, Safari 16.4 and 26.0 posts.
- What Chrome for Android keeps visible (status bar, navigation bar) and which gestures exit fullscreen there — tried: web.dev fullscreen article, MDN guide, WHATWG spec, searches of developer.chrome.com; only general statements found.
- Whether Safari on iOS and Chrome for Android apply the manifest `orientation` member — tried: MDN `orientation` pages (old and new URL), web.dev manifest article, WebKit posts.
- Whether `screen.orientation.lock()` is supported in Chrome for Android, and its status in current Safari on iOS beyond the Safari 16.4 / bug 257695 statements — tried: MDN lock page, W3C spec, WebKit posts.
- Whether current Safari on iOS hides the address bar on scroll — tried: search of webkit.org and developer.apple.com; no page found.
- The Chrome for Android behavior of a home-screen shortcut when installability criteria are unmet on a GMS device.

## Outside the assignment

- WebAPK vs home-screen shortcut behavior on Android devices without Google Mobile Services.
- `display_override` and `window-controls-overlay` display mode.
- `beforeinstallprompt` unsupported on iOS.
