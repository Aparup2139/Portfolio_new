# Aparup Ghosh, research portfolio

Plain HTML, CSS and JavaScript. Nothing to install and nothing to build.

## See it on your computer

Open `public/index.html` in a browser. No server needed.

## Put it on Render

1. Push this folder to a GitHub repository, with `render.yaml` at the top level.
2. In Render, choose New, then Blueprint, and pick the repository.
3. Select Apply. Render reads `render.yaml` and publishes the `public` folder.

Every later push to the repository updates the site.

To set it up by hand instead, choose New, then Static Site, leave the build command empty and set the publish directory to `public`.

## Change something

| What | Where |
| --- | --- |
| Name, position, About, interests, selected papers | `public/index.html` |
| Full paper list | `public/publications.html` |
| Projects | `public/projects.html` |
| Education and internships | `public/experience.html` |
| Contact details | `public/contact.html` |
| BMD-CD page | `public/bmd-cd.html` |
| AAS-U-Net page | `public/aas-u-net.html` |
| Colours, fonts, spacing | `public/css/site.css` |
| Slider, sortable table, page transitions | `public/js/site.js` |
| CV | replace `public/aparup-ghosh-cv.pdf`, keeping the file name |

Colours for the light and dark modes are set once each, at the top of `site.css`.

### Put your photo on the home page

1. Save a square photo as `public/img/photo.jpg`, at least 500 pixels wide.
2. In `public/index.html`, find the comment that starts the photo card and follow it: the round before-and-after image is replaced by one `<img class="photo">` line.

In the big results table on the BMD-CD page, each row also keeps its numbers in `data-v`, in the order LEVIR-CD, WHU-CD, DSIFN-CD, CDD. Change both places if you correct a score.

## Where the figures come from

- Change maps: Figure 3 of the BMD-CD paper, cut into tiles and enlarged. The red and blue were shifted slightly to match the page.
- Landslide tiles: the saved outputs of the training notebook, one image pixel for each model pixel.
- Method diagrams: Figure 1 of the BMD-CD paper and Figure 4 of the AAS-U-Net paper.
- Dataset samples: Figures 1 and 2 of the AAS-U-Net paper.

## Credits

- Layout after the [al-folio](https://github.com/alshedivat/al-folio) theme (MIT licence), as used on [dipanjyoti.github.io](https://dipanjyoti.github.io/).
- Roboto, under the SIL Open Font License 1.1.
- Icons from Font Awesome Free (CC BY 4.0) and Simple Icons (CC0).
