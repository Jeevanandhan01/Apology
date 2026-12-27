# A Purr-fect Little Apology 🐾

A single-page static website. No build step, no install: open `index.html` in a browser.

## Make it yours

Everything personal is in [`js/content.js`](js/content.js).

| What | How |
|---|---|
| Names | `recipientName`, `creatorName` (hidden while still in `[brackets]`) |
| Letter | `personalLetter`. Keep the backticks. A blank line starts a new paragraph. |
| Three card messages | `messages` |
| Photos | Copy them to `assets/photos/` as `photo-01.jpg` … `photo-06.jpg` and edit the captions |
| Video | `assets/video/christmas-what-if.mp4`, poster `christmas-what-if-poster.jpg` |
| Music | `music` points to `assets/audio/audio.mp3`. It starts when the first button is tapped and loops. Use only music you have permission to use. |

File names are case-sensitive once hosted: `photo-01.JPG` will not match `photo-01.jpg`.
iPhone `.HEIC` photos must be converted to `.jpg`. Resize photos to about 1600px wide, and use an H.264 `.mp4` for the video.

Until a photo or video file exists, the page shows a placeholder, and the browser console notes the missing file.

## Before you send it

- Proofread the letter.
- Add your photos and video, or delete unused photo lines in `content.js`.
- Open the hosted link on a phone and go through the whole page.

## Sharing and privacy

### GitHub Pages

1. Create a repository on GitHub and push this folder to its `main` branch.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, then `main` and `/ (root)`, and save.
4. After a minute or two the site is at `https://<your-username>.github.io/<repository-name>/`.

The brief (`purrfect_apology_website_brief.md`) contains private details. **Do not commit it** if the repository
is public. It is listed in `.gitignore`.


**A publicly hosted URL can be opened by anyone who has the link.** This site is not password-protected or private.
It asks search engines not to index it, which is a request, not protection. A public GitHub repository also exposes
your photos and messages. Only include media you are comfortable sharing.

The only external request is for the fonts (Google Fonts). There are no analytics, trackers or forms.
