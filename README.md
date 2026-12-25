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
| Home page text, papers, experience | `public/index.html` |
| BMD-CD page | `public/bmd-cd.html` |
| AAS-U-Net page | `public/aas-u-net.html` |
| Colours, fonts, spacing | `public/css/site.css` |
| Slider, sortable table, page transitions | `public/js/site.js` |
| CV | replace `public/aparup-ghosh-cv.pdf`, keeping the file name |

Colours are set once, at the top of `site.css`.

In the big results table on the BMD-CD page, each row also keeps its numbers in `data-v`, in the order LEVIR-CD, WHU-CD, DSIFN-CD, CDD. Change both places if you correct a score.

## Where the figures come from

- Change maps: Figure 3 of the BMD-CD paper, cut into tiles and enlarged. The red and blue were shifted slightly to match the page.
- Landslide tiles: the saved outputs of the training notebook, one image pixel for each model pixel.
- Method diagrams: Figure 1 of the BMD-CD paper and Figure 4 of the AAS-U-Net paper.
- Dataset samples: Figures 1 and 2 of the AAS-U-Net paper.

## Fonts

Castoro and Anek Latin, both under the SIL Open Font License 1.1, which allows hosting them with the site.
