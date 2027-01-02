# Journey 03 · Changing the landing-page theme

Source walkthrough for [00.01](../volumes/00-computer-foundations/00.01.md). This is a static prediction. Use an invented initial state of light and assume the button has already appeared at the home address. The animation is optional.

    1 Person → button                   press once
    2 Button → handleClick              current light, next dark
    3 Handler → appearance helper       circle, top right
    4 Handler → browser or direct call  request switchTheme
    5 switchTheme → React               request dark
    6 React → page and saved store      dark label, dark text
    7 Animation completion → cleanup    remove temporary styling

Read down for causes. The arrow points to the recipient. Step 7 describes the animated branch. In the direct branch cleanup is requested immediately after step 5 and may precede step 6. React is the library coordinating updates to the displayed interface.

1. client/src/App.tsx 12 and 130–137 connect the landing application to ThemeToggle except at the two excluded addresses. In client/src/components/ThemeToggle.tsx 75–81 the button names handleClick as the recipient.
2. ThemeToggle 47–48 reads the choice held by this button. Light gives dark. The calculation alone has no visible effect.
3. Lines 50–54 call generateTransitionCSS. In client/src/lib/theme-animations.ts 96–106 the circle branch returns styling text from generateCircleCSS. ThemeToggle 7–18 finds or creates a page style element, gives it a shared identifier and replaces its text. The returned element is not used by this caller.
4. Lines 57–71 ask whether the browser supplies a callable transition operation. If so, the browser receives switchTheme as instructions to run during the change. Otherwise the code calls it directly.
5. Line 54 requests an update through setTheme. No useful return value is required from the button handler. The changed data drives the next view.
6. Lines 82–92 choose the visible icon for the new choice. Lines 40–45 remove old appearance labels, add dark and write the text dark under theme. The dark background rule is in client/src/index.css 37–38. No explicit request to a server, external provider or database appears in this click path. A separate page-level provider has its own state. Sharing a storage name does not itself update that state.
7. Lines 20–22 and 64–72 remove the temporary style if present. On the animated path cleanup is registered for when the transition finishes or fails. A synchronous failure before registration would bypass that cleanup. If the storage write fails, the appearance label may have changed already. These are inferred failure cases, never induced in the application.

To check this by hand, start dark and cross out the transition capability. The immediate branch requests light, removes its temporary style and leaves the later update to apply light. Compare the two cards in 00.01. Remaining verification includes actual rendering order and interaction with the separate provider.
