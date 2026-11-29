# fernhill-it.de

Fernhill IT is the sample company in the docs screenshots. Its domain is ours,
so nobody else can put something behind the addresses the docs show, and it
serves a joke site for readers who type them in:

- `site/index.html`: fernhill-it.de, the company's website
- `site/desk/`: desk.fernhill-it.de, the console address from the screenshots.
  A sign-in form that sends nothing and answers every try with a joke.
- `site/status/`: status.fernhill-it.de, a status page with made-up incidents

Every page says at the bottom that the company doesn't exist and links to
neode.sk. Texts are in English and German, side by side in the HTML as
`lang="en"` and `lang="de"` elements; `assets/fernhill.js` picks one. Names of
people and customers come from the rename list the screenshots are made with,
so keep them in step with the docs.

The site is plain files, with no build. To look at it locally:

```sh
cd fernhill/site && python -m http.server 8377
# http://localhost:8377/  http://localhost:8377/desk/  http://localhost:8377/status/
```

Deploy with `bash fernhill/deploy.sh`. It isn't part of the website's deploy
workflow. `nginx.conf` is the vhost on the web server.

The domain has no mail: SPF and DMARC refuse everything sent in its name.
