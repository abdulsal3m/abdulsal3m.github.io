# abdulsal3m.github.io

Personal academic site of Abdul-Salem Beibitkhan. Plain Jekyll, no theme, built by GitHub Pages on push.

## Where things live

| To change | Edit |
| --- | --- |
| Name, tagline, email, profile links, photo | `_config.yml` (`author:`) |
| Bio, "Now" list, research interests | `index.md` |
| Publications | `_data/publications.yml` |
| News | `_data/news.yml` |
| Projects | `_data/projects.yml` |
| CV | drop the PDF at `files/cv.pdf` (links appear once it exists) |
| Navigation | `_data/navigation.yml` |
| Colors, type, layout | `assets/css/main.css` (tokens at the top) |

For a portrait, put the image in `assets/img/` and set `author.photo` to its path.

Each file starts with a comment saying which part of the page it controls, and `assets/css/main.css` opens with a table of contents.

## Preview locally

```sh
bundle install
bundle exec jekyll serve
```

Then open http://localhost:4000. Restart the server after editing `_config.yml`.
