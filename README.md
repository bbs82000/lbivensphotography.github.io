# LBivens Portfolio — updated with Google Drive video

Open index.html in Safari. Replace the five JPEG placeholders in images/ with your own artwork, using the exact same filenames. Keep index.html, style.css and script.js together. The Google Drive video is embedded and linked already; do not upload the original MP4 to GitHub. Verify sharing permissions and copyright/fair-use basis before publication. If you already personalized a separate folder, keep your work and copy only the updated video section instead. Add all other completed course projects.

# LBivens — Digital Art & Photography Portfolio

A beginner-friendly, single-page HTML/CSS/JavaScript portfolio. No dependencies or installation required.

## 1. Preview locally on your Mac
1. Unzip the download. Keep all files and folders together.
2. Double-click `index.html` to open it in Safari or Chrome.
3. Try the gallery category buttons, click an image, and close the preview with X or Escape.
4. To edit, install Visual Studio Code (https://code.visualstudio.com/) and choose File > Open Folder, then select the portfolio folder. Save edits with Command+S and refresh the browser.

## 2. Replace the five placeholder images
Export your actual artwork as JPEG (sRGB, around 1200–1600 pixels wide) and save each image in `images/` with exactly the name below. If you choose PNG instead, change the file extension in the HTML as well.

| Assignment | Filename |
|---|---|
| Photoshop composite | `images/collage.jpg` |
| Illustrator logo | `images/logo.jpg` |
| Blender render | `images/blender-render.jpg` |
| Processing cityscape screenshot | `images/cityscape.jpg` |
| Premiere video title frame | `images/video-poster.jpg` |

All supplied JPGs are clearly labeled placeholders, not your artwork. After replacing them, change the image `alt` text in `index.html` so it describes your actual image. Verify every project title and description. Duplicate a project `<article>` for any missing course assignment; update its title, image, description, and category.

## 3. Add your actual video and interactive sketch
- Export your video to `media/video.mp4` (under 25 MB for GitHub browser uploads) and remove the HTML comment markers surrounding the `<video>` line in the video project. If your file is too large, host it on an appropriate video platform and use the commented link example instead. Add captions or a transcript if available.
- For Processing, add a screen capture and a link to your actual hosted interactive project if applicable. A Java-mode `.pde` file does not run directly in a web browser. You may port it to browser-based JavaScript separately if required. Replace `YOUR_URL` in the commented example with your actual public link and uncomment it.
- Review your public media for private information and rights to use any third-party images or music.

## 4. Understand the code
- `index.html` defines headings, navigation, cards, descriptions, relative image paths, and the lightbox structure.
- `style.css` sets the colors, spacing, typography, and responsive 3/2/1-column grid. Change the color variables at the top to make the design your own.
- `script.js` handles project filtering and enlarging images. The dialog supports keyboard Escape and restores focus when closed.

## 5. Publish to GitHub Pages
1. Create a free GitHub account and verify your email.
2. Create a public repository named `username.github.io` (use your actual username).
3. In the repository choose Add file > Upload files. Upload the CONTENTS of this folder, not the outer portfolio folder. Preserve `images/` and `media/` paths. `index.html` must be at the repository root.
4. Click Commit changes.
5. Open Settings > Pages. Under Build and deployment choose Deploy from a branch, then main and /(root). Save.
6. Once deployed, visit `https://username.github.io` with your actual username. Test in a private browser window and on a phone.
7. Submit the website URL and repository URL, and post the website link on your course discussion board.

Official help: https://docs.github.com/en/pages/quickstart

## Final checklist
- [ ] Replace all placeholders with final original course artwork.
- [ ] Verify name, intro, titles and project descriptions.
- [ ] Include all completed assignments and applicable videos/interactive links.
- [ ] Make your own visual design refinements.
- [ ] Test filter and image enlargement on desktop and mobile.
- [ ] Publish the public repository and verify the public website.
- [ ] Submit both URLs and post the website link to the discussion board.
