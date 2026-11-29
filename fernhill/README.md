# fernhill-it.de

Fernhill IT is the sample company in the docs screenshots. Its domain is ours,
so nobody else can put something behind the addresses the docs show, and it
serves a joke site for readers who type them in:

- `site/index.html`: fernhill-it.de, the company's website
- `site/status/`: status.fernhill-it.de, a status page with made-up incidents

desk.fernhill-it.de, the console address from the screenshots, is a NeoDesk
test server of ours with Fernhill IT's branding. It follows every release,
release candidates included, and only our own accounts sign in. Its client
API is api.fernhill-it.de and devices reach it on relay.fernhill-it.de.
`nginx.conf` passes both web names on to that server. None of the names
sends HSTS, because the docs screenshot tools open http://desk.fernhill-it.de
mapped to a local console.

Every page says at the bottom that the company doesn't exist and links to
neode.sk. Texts are in English and German, side by side in the HTML as
`lang="en"` and `lang="de"` elements; `assets/fernhill.js` picks one. Names of
people and customers come from the rename list the screenshots are made with,
so keep them in step with the docs.

The site is plain files, with no build. To look at it locally:

```sh
cd fernhill/site && python -m http.server 8377
# http://localhost:8377/  http://localhost:8377/status/
```

Deploy with `bash fernhill/deploy.sh`. It isn't part of the website's deploy
workflow. `nginx.conf` is the vhost on the web server.

## Photos and font

The photos are public domain (CC0), from StockSnap and rawpixel, resized to
WebP. None shows a person: the team's pictures are their desks and chairs.
All of them have the same colour grade (less colour, green-tinted shadows) so
they look like one shoot; grade a new photo the same way before adding it.

| File | Source |
|---|---|
| hero.webp | https://stocksnap.io/photo/foggy-forest-ELJWMZPYEY |
| boardroom.webp | https://stocksnap.io/photo/office-work-FSU5SG0X4U |
| corridor.webp | https://www.rawpixel.com/image/6024318/office-hallway-free-public-domain-cc0-photo |
| mara.webp | https://www.rawpixel.com/image/3292768/free-photo-image-armchair-cc0-chair |
| sam.webp | https://stocksnap.io/photo/macbook-laptop-LZABBOPC51 |
| tom.webp | https://www.rawpixel.com/image/5941726/free-public-domain-cc0-photo |
| lena.webp | https://stocksnap.io/photo/lake-water-19TOHMNSZ5 |
| jonas.webp | https://stocksnap.io/photo/office-desk-0NML1Q2CFH |
| desk.webp | https://stocksnap.io/photo/macbook-computer-JPZDGEMDH3 |

The font is IBM Plex Sans, under the SIL Open Font License (text next to the
file) and served from the site itself.

The client logos are SVG drawings with the names as outlines, so the site
loads no font for them. `python fernhill/tools/make_logos.py` draws them, writes
`site/assets/logos/<client>.svg` and puts the same drawings into `index.html`.
Their typefaces are DM Serif Display and Jost (Pineapple), Barlow Condensed
(Kestrel) and Space Grotesk (Mossgate), all under the SIL Open Font License. The files in
`tools/fonts` hold only the letters of the names, so a renamed client needs a
new font file.

The domain has no mail: SPF and DMARC refuse everything sent in its name.
