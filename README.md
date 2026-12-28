# Ripple for Windows

A five-page, static launch site. Open `index.html` in a browser. The fonts, animation code, and 32-second launch film are included. No package installation, account, build command, or server is needed.

Use **this folder** as the root of the website repository. Keep the parent desktop project, private configuration and unreleased builds outside the site.

## Local preview

For a preview over HTTP, run this from the folder and open [the local site](http://127.0.0.1:8100/).

```sh
python -m http.server 8100 --bind 127.0.0.1
```

## Release the Windows download

The public download is disabled while `url` in `release.js` is empty. Leave it blank until the build is ready.

1. Attach the Windows ZIP to a public release, then copy its direct asset URL. A link to the release description opens a web page instead of downloading the file.
2. Set `url` and `version` in `release.js`. Use the actual public release address in place of the example below.
3. Open `download.html` and test the link. Push this folder to update the site when you are ready.

```js
window.RIPPLE_RELEASE = Object.freeze({
  url: "https://github.com/OWNER/REPOSITORY/releases/download/v1.0.0/Ripple-Windows.zip",
  version: "v1.0.0"
});
```

A relative path such as `downloads/Ripple-Windows.zip` also works if the ZIP is hosted alongside the website. External servers control the final download response. To return to Coming soon, clear the URL.

## Editing

- `index.html` and `assets/home.js` contain the walkthrough and film player.
- `playground.html` and `assets/playground.js` simulate four commands entirely in the browser. The demo never records audio or controls your real desktop.
- `assets/commands.js` contains the searchable examples.
- `faq.html` and `download.html` contain setup and release information.
- `assets/site.js` contains shared navigation, sound controls, release handling, and footer.
- `assets/style.css` handles layout, page transitions and reduced motion.
- `assets/orb.js` renders the interactive character in WebGL, with a CSS fallback.
- `assets/fonts/OFL.txt` accompanies the Rubik font files.

All page paths are relative, so the site can also live under a repository subdirectory. Interface sounds start off. The film has its own audio controls.
