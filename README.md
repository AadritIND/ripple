# Ripple for Windows

A static launch site with seven pages. Open `index.html` in a browser. The fonts, animation code, and 32-second launch film are included. No package installation, account, build command, or server is needed.

Use **this folder** as the root of the website repository. Keep the parent desktop project, private configuration and unreleased builds outside the site.

## Local preview

For a preview over HTTP, run this from the folder and open [the local site](http://127.0.0.1:8100/).

```sh
python -m http.server 8100 --bind 127.0.0.1
```

## Release the Windows download

The public download is disabled while `url` in `release.js` is empty. Leave it blank until the build is ready.

1. Attach the Windows ZIP or installer to a public release, then copy its direct asset URL. A link to the release description opens a web page instead of downloading the file.
2. Set `url` and `version` in `release.js`. Use the actual public release address in place of the example below.
3. Open `download.html` and test the link. Push this folder to update the site when you are ready.

```js
window.RIPPLE_RELEASE = Object.freeze({
  url: "https://github.com/OWNER/REPOSITORY/releases/download/v1.0.0/Ripple-Windows.zip",
  version: "v1.0.0"
});
```

A relative path such as `downloads/Ripple-Windows.zip` also works if the ZIP is hosted alongside the website. External servers control the final download response. To return to Coming soon, clear the URL.

## Privacy and release review

Review `privacy.html` and `terms.html` before publishing. They describe the current website and Windows preview. Check them against the final app, hosting logs, third-party services, and the laws that apply where you operate. Confirm the operator details, contact, support email retention practices and licence for the package. Update the revision dates when you edit the text.

The public contact is `aadritind@gmail.com` in both pages and `faq.html`. The site saves the chosen colour and sound settings in local storage under `rippleTone` and `rippleSound`. Open the site over HTTP to share these settings across pages. Browsers can isolate storage for individual files. You can clear both settings on the privacy page.

## Editing

- `index.html` and `assets/home.js` contain the scroll walkthrough and desktop confessions. Each response links to a matching command via `commands.html?q=...`.
- `playground.html` and `assets/playground.js` simulate four commands entirely in the browser. The demo never records audio or controls your real desktop.
- `commands.html` and `assets/commands.js` contain the searchable examples and English/Hinglish command builder.
- `faq.html` and `assets/faq.js` handle the searchable guide and keyboard shortcut previews.
- `download.html` contains the release status, setup planner and installation steps.
- `assets/interactions.js` draws the interactive waveform, saves colour preferences, estimates setup sizes and powers the legal page controls.
- `assets/site.js` contains shared navigation, sound controls, trailer, release handling and footer.
- `assets/style.css` contains the base layout and `assets/interface.css` styles the controls, responsive layouts, scroll effects and print views.
- `assets/scene.js` runs the interactive hero, command previews, local app artwork, quest counter and click effects. The previews simulate actions without launching anything.
- `assets/sky.css` defines the sky theme, responsive layouts, new sections and animations. Motion follows the visitor’s reduced motion setting. The 3D elements use local WebP renders.
- `assets/Ripple.ico` is a direct copy of the Windows icon. Replace it when the app artwork changes.
- `assets/fonts/OFL.txt` accompanies the Rubik font files.

All page paths are relative, so the site can also live under a repository subdirectory. Interface sounds start off. The film has its own audio controls.
